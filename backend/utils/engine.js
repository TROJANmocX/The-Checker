// Core Brain Wiring Engine V2.1

// -- CONFIGURATION --

const DIMENSIONS = {
    "Logic_Emotion": {
        positive: "Emotion", // High score
        negative: "Logic",   // Low score
        questions: {
            // "Logic" questions map to negative (score 1-5 where 5 is high logic -> implies low emotion score? No.)
            // Let's standardise: Score is for "Emotion".
            // If user agrees with Logic Q, that is Low Emotion.
            // If user agrees with Emotion Q, that is High Emotion.
            positiveQ: [21, 23, 25, 27, 29, 30], // High score = Emotion
            negativeQ: [2, 3, 4, 7, 8, 10]       // High score = Logic (so subtract from total)
        }
    },
    "Introversion_Extraversion": {
        positive: "Extraversion",
        negative: "Introversion",
        questions: {
            positiveQ: [11, 13, 16, 18, 20],
            negativeQ: [5, 12, 14, 17, 19, 26]
        }
    },
    "Structure_Chaos": {
        positive: "Chaos",
        negative: "Structure",
        questions: {
            positiveQ: [9, 42, 43, 45, 49],
            negativeQ: [1, 6, 31, 39, 41, 47]
        }
    },
    "Stability_Risk": {
        positive: "Risk",
        negative: "Stability",
        questions: {
            positiveQ: [33, 36, 38, 42, 46],
            negativeQ: [32, 37, 39, 40]
        }
    },
    "Self_Others": {
        positive: "Others",
        negative: "Self",
        questions: {
            positiveQ: [15, 18, 23, 32],
            negativeQ: [10, 34, 35, 48, 50]
        }
    }
};

// Combinatoric Type Mappings (Primary)
const CORE_TYPES = {
    // Logic + Structure
    "Logic_Structure": { name: "The Architect", desc: "Strategic, disciplined, terrifyingly competent.", direction: "You thrive in systems you built yourself. Delegate the upkeep." },
    // Logic + Risk
    "Logic_Risk": { name: "The Strategist", desc: "Big-picture thinker, bold decisions.", direction: "You need high-stakes autonomy. Routine is your kryptonite." },
    // Emotion + Introversion
    "Emotion_Introversion": { name: "The Deep Thinker", desc: "Insightful, emotionally intelligent.", direction: "Your value comes from depth, not speed. Protect your isolation." },
    // Emotion + Extraversion
    "Emotion_Extraversion": { name: "The Connector", desc: "Empathy, social glue.", direction: "You wither in isolation. Build networks, don't just join them." },
    // Extraversion + Risk
    "Extraversion_Risk": { name: "The Firestarter", desc: "Energy, charisma, momentum.", direction: "You need momentum more than manuals. Start before you're ready." },
    // Structure + Others
    "Structure_Others": { name: "The Caregiver Leader", desc: "Reliable, protective, grounded.", direction: "Your strength is stability. Don't set yourself on fire to keep others warm." },
    // Structure + Self
    "Structure_Self": { name: "The Executor", desc: "Gets shit done. Period.", direction: "Chaos offends you. Bring order to the messiest problems you can find." },
    // Risk + Self
    "Risk_Self": { name: "The Independent Flame", desc: "Freedom, originality.", direction: "Rules are suggestions. Build your own game." }
};

// -- ENGINE LOGIC --

const calculateDimensionScore = (dimensionKey, answers) => {
    const config = DIMENSIONS[dimensionKey];
    let rawScore = 0;

    // Positive Questions: 5 = High Positive Signal
    config.questions.positiveQ.forEach(qId => {
        const val = answers[qId] || 3; // Default neutral
        rawScore += (val - 3); // Map 1..5 to -2..+2
    });

    // Negative Questions: 5 = High Negative Signal (Low Positive)
    config.questions.negativeQ.forEach(qId => {
        const val = answers[qId] || 3;
        rawScore -= (val - 3); // Map 1..5 to +2..-2 (inverted)
    });

    // Normalize to -1.0 to 1.0 (approx)
    // Actually, let's keep it raw sum for "Magnitude"
    return {
        score: rawScore,
        label: rawScore > 0 ? config.positive : config.negative,
        absScore: Math.abs(rawScore)
    };
};

export const determineCoreType = (answers) => {
    // 1. Calculate all dimensions
    const scores = {};
    Object.keys(DIMENSIONS).forEach(dim => {
        scores[dim] = calculateDimensionScore(dim, answers);
    });

    // 2. Find Dominant Dimensions (Top 2 by absolute magnitude)
    const sortedDims = Object.keys(scores).sort((a, b) => scores[b].absScore - scores[a].absScore);
    const primaryDim = sortedDims[0];
    const secondaryDim = sortedDims[1];

    // Find Shadow Dimension (Lowest Absolute Score = "Where you lack definition/control")
    const shadowDim = sortedDims[sortedDims.length - 1];

    const trait1 = scores[primaryDim].label; // e.g., "Logic"
    const trait2 = scores[secondaryDim].label; // e.g., "Risk"

    // 3. Match Combinations
    let coreType = CORE_TYPES[`${trait1}_${trait2}`] || CORE_TYPES[`${trait2}_${trait1}`];

    // Fallback logic
    if (!coreType) {
        coreType = {
            name: `The ${trait1} Dominant`,
            desc: `You are driven primarily by ${trait1}.`,
            direction: "Lean into your strengths, but watch for blind spots."
        };
    }

    // Hardcoded Fallback for "Balanced"
    if (scores[primaryDim].absScore < 3) {
        coreType = { name: "The Adaptive Human", desc: "Versatile, resilient. A rare balance.", direction: "You are the universal adapter. Fit everywhere, but don't lose yourself." };
    }

    // 4. Secondary Flavor (Clinical Naming Fix)
    // New: "The Architect // Risk Lean"
    const secondaryFlavor = `${coreType.name} // ${trait2} Lean`;

    // 5. Shadow Mode (With Triggers)
    let shadowDescription = "";
    let shadowTrigger = "";

    if (shadowDim === "Logic_Emotion") {
        shadowDescription = "Emotional Shutdown or Logic Paralysis";
        shadowTrigger = "Triggered when forced to suppress your nature for too long.";
    }
    if (shadowDim === "Introversion_Extraversion") {
        shadowDescription = "Isolation Spiral or Manic Socializing";
        shadowTrigger = "Triggered by prolonged mismatched social battery.";
    }
    if (shadowDim === "Structure_Chaos") {
        shadowDescription = "Burnout Avoidance or Rigid Control";
        shadowTrigger = "Triggered by lack of clear boundaries or stifling rigidity.";
    }
    if (shadowDim === "Stability_Risk") {
        shadowDescription = "Paralyzing Fear or Reckless Gambling";
        shadowTrigger = "Triggered by sudden upheaval or stagnant routine.";
    }
    if (shadowDim === "Self_Others") {
        shadowDescription = "Narcissistic Loop or Martyrdom";
        shadowTrigger = "Triggered by losing yourself in others or feeling taken for granted.";
    }

    return {
        core: coreType,
        secondary: secondaryFlavor,
        shadow: {
            mode: `Low ${shadowDim.replace('_', ' / ')} Focus`,
            desc: shadowDescription,
            trigger: shadowTrigger
        }
    }
};

// stub exports to keep imports in App.jsx valid (unused but prevents crash)
export const getInitialProfile = () => ({});
export const updateProfile = () => ({});
export const determineCognitiveStyle = () => "";
export const determineMotivation = () => "";
export const determineCareer = () => "";
export const determineDating = () => "";
export const determineVibe = () => "";
