// Relationship Dynamics & Hard Truths V4 (Tier 3 Updates)

const TYPE_ATTRIBUTES = {
    "The Architect": { structure: 2, emotion: 0, risk: 1, autonomy: 2, label: "The Logical Builder" },
    "The Strategist": { structure: 1, emotion: 0, risk: 2, autonomy: 2, label: "The High-Stakes Thinker" },
    "The Deep Thinker": { structure: 1, emotion: 2, risk: 0, autonomy: 1, label: "The Sensitive Soul" },
    "The Connector": { structure: 0, emotion: 2, risk: 1, autonomy: 0, label: "The Social Heart" },
    "The Firestarter": { structure: 0, emotion: 1, risk: 2, autonomy: 2, label: "The Charismatic Pivot" },
    "The Caregiver Leader": { structure: 2, emotion: 2, risk: 0, autonomy: 0, label: "The Protector" },
    "The Executor": { structure: 2, emotion: 0, risk: 0, autonomy: 1, label: "The Efficient Doer" },
    "The Independent Flame": { structure: 0, emotion: 1, risk: 2, autonomy: 2, label: "The Solo Artist" },
    "The Adaptive Human": { structure: 1, emotion: 1, risk: 1, autonomy: 1, label: "The Chameleon" }
};

export const RELATIONSHIP_DATA = {
    "default": {
        mistookForLove: "You mistook familiarity for safety.",
        triggers: ["Being ignored", "Lack of direction", "Broken promises"],
        quietMatch: "The Secure Builder",
        timeline: ["Curiosity", "Attachment", "Doubt", "Silence"],
        loveLanguage: { give: "Acts of Service", reality: "You give loyalty, but you need reassurance." },
        careerConflict: "Work is your escape from intimacy.",
        rebound: { risk: "Medium", sign: "You latch onto the first person who listens." }
    },
    // LOGIC + STRUCTURE
    "The Architect": {
        mistookForLove: "You mistook their dependence on you for intimacy.",
        triggers: ["Illogical emotional outbursts", "Inefficiency", "Being forced to socialize"],
        quietMatch: "The Secure Planner (Life Path 4 or 8)",
        heatMap: { chemistry: "Mental", stability: "High", communication: "Direct", direction: "Upward" },
        timeline: ["Intellectual Sparring", "System Building", "Emotional Optimization", "Efficiency Audit"],
        loveLanguage: { give: "Competence", reality: "You show love by fixing their problems, not holding their hand." },
        careerConflict: "High standards at work spill over. You treat your partner like an underperforming employee.",
        rebound: { risk: "Low", sign: "You analyze the breakup so hard you forget to date. When you do, it's purely functional typecasting." },
        quietMatchDesc: "Someone who respects your systems but reminds you to step outside them."
    },
    // LOGIC + RISK
    "The Strategist": {
        mistookForLove: "You mistook a shared enemy for a shared future.",
        triggers: ["Routine without purpose", "Being micromanaged", "Small thinking"],
        quietMatch: "The Independent Equal (Life Path 1 or 5)",
        heatMap: { chemistry: "Intense", stability: "Variable", communication: "Debate", direction: "Fast" },
        timeline: ["Adrenaline Rush", "Power Couple Phase", "Boredom Creep", "Calculated Exit"],
        loveLanguage: { give: "Strategy", reality: "You show love by planning their future, often without asking them." },
        careerConflict: "Your ambition consumes the oxygen. You need a partner who has their own air supply.",
        rebound: { risk: "High", sign: "You seek 'fun' to distract from failure. You confuse distraction with connection." },
        quietMatchDesc: "A partner who has their own empire and doesn't need to rule yours."
    },
    // EMOTION + INTROVERSION
    "The Deep Thinker": {
        mistookForLove: "You mistook their trauma dumping for vulnerability.",
        triggers: ["Surface-level interactions", "Being rushed", "Emotional dismissal"],
        quietMatch: "The Gentle Protector (Life Path 2 or 6)",
        heatMap: { chemistry: "Soulful", stability: "Medium", communication: "Deep", direction: "Inward" },
        timeline: ["Soul Recognition", "Hermit Mode", "Over-Analysis", "Silent Withdrawal"],
        loveLanguage: { give: "Understanding", reality: "You show love by listening, but you forget to speak." },
        careerConflict: "Emotional exhaustion from work leaves nothing for home. You come home to hide, not to connect.",
        rebound: { risk: "Medium", sign: "You isolate until you feel lonely, then over-attach to the first person who shows kindness." },
        quietMatchDesc: "Someone who sits in the silence with you without trying to fill it."
    },
    // EMOTION + EXTRAVERSION
    "The Connector": {
        mistookForLove: "You mistook being needed for being loved.",
        triggers: ["Isolation", "Silence as punishment", "Feeling invisible"],
        quietMatch: "The Grounded Fan (Life Path 3 or 6)",
        heatMap: { chemistry: "Warm", stability: "Low", communication: "Constant", direction: "Outward" },
        timeline: ["Instant Best Friends", "Enmeshment", "Resentment", "Explosive Break"],
        loveLanguage: { give: "Presence", reality: "You show love by including them, but you panic when they need space." },
        careerConflict: "Your network is your net worth, so your partner often feels like just another contact.",
        rebound: { risk: "Very High", sign: "You cannot be alone. You fill the void with noise and new bodies immediately." },
        quietMatchDesc: "Someone stable enough to handle your social energy without draining it."
    },
    // EXTRAVERSION + RISK
    "The Firestarter": {
        mistookForLove: "You mistook emotional unpredictability for depth.",
        triggers: ["Restrictions on freedom", "Repetitive days", "Possessiveness"],
        quietMatch: "The Calm Anchor (Life Path 9 or 5)",
        heatMap: { chemistry: "Electric", stability: "Low", communication: "Expressive", direction: "Anywhere" },
        timeline: ["Fast Connection", "Adventure/Chaos", "Suffocation", "Sudden Disappearance"],
        loveLanguage: { give: "Experience", reality: "You show love by taking them on a ride, not by building a home." },
        careerConflict: "High autonomy career + low structure home = emotional drift. You're always chasing the next big thing.",
        rebound: { risk: "High", sign: "You chase adrenaline to numb the pain. You date 'projects' to avoid introspection." },
        quietMatchDesc: "The person who feels like home, not a hotel room."
    },
    // STRUCTURE + OTHERS
    "The Caregiver Leader": {
        mistookForLove: "You mistook their potential for their reality.",
        triggers: ["Chaos/Mess", "Ungratefulness", "Instability"],
        quietMatch: "The Appreciative Partner (Life Path 2 or 8)",
        heatMap: { chemistry: "Nurturing", stability: "Very High", communication: "Caring", direction: "Steady" },
        timeline: ["Rescue Mission", "Parenting Phase", "Martyrdom", "Burnout"],
        loveLanguage: { give: "Protection", reality: "You show love by managing their life. That's effective, but unsexy." },
        careerConflict: "You spend all day managing people. You come home and want to be taken care of, but you can't let go of the wheel.",
        rebound: { risk: "Medium", sign: "You find someone 'broken' to fix immediately because it gives you purpose." },
        quietMatchDesc: "Someone who pours into your cup instead of just drinking from it."
    },
    // STRUCTURE + SELF
    "The Executor": {
        mistookForLove: "You mistook a checklist match for a soul connection.",
        triggers: ["Flakiness", "Ambiguity", "Lazy partners"],
        quietMatch: "The Reliable Co-Pilot (Life Path 4)",
        heatMap: { chemistry: "Functional", stability: "High", communication: "Clear", direction: "Forward" },
        timeline: ["Assessment", "Merger", "Maintenance", "Termination w/ Cause"],
        loveLanguage: { give: "Reliability", reality: "You show love by showing up on time. To you, that is the highest romance." },
        careerConflict: "You treat dates like meetings. Efficient, agenda-driven, and devoid of magic.",
        rebound: { risk: "Low", sign: "You don't rebound; you re-staff. You replace the position efficiently." },
        quietMatchDesc: "Someone who respects your ambition but teaches you to rest."
    },
    // RISK + SELF
    "The Independent Flame": {
        mistookForLove: "You mistook adrenaline for compatibility.",
        triggers: ["Clinginess", "Future planning too soon", "Boredom"],
        quietMatch: "The fellow Free Spirit (Life Path 5 or 7)",
        heatMap: { chemistry: "Wild", stability: "None", communication: "Sporadic", direction: "Tangent" },
        timeline: ["Chase", "Capture", "Panic", "Ghost"],
        loveLanguage: { give: "Freedom", reality: "You show love by letting them be. Sometimes that looks like neglect." },
        careerConflict: "Your career requires total freedom. A partner feels like an anchor, not a sail.",
        rebound: { risk: "High", sign: "You flee to a new city/job/lover to avoid processing the loss." },
        quietMatchDesc: "Someone who runs alongside you, not behind you."
    },
    // ADAPTIVE
    "The Adaptive Human": {
        mistookForLove: "You mistook mirroring them for finding yourself.",
        triggers: ["Being forced to choose", "Conflict", "Rigidity"],
        quietMatch: "The Decisive Lead (Life Path 1 or 8)",
        heatMap: { chemistry: "Fluid", stability: "Medium", communication: "Adapted", direction: "Flexible" },
        timeline: ["Mirroring", "Comfort", "Identity Crisis", "Drifting Away"],
        loveLanguage: { give: "Adaptability", reality: "You show love by becoming what they need. Eventually, you vanish." },
        careerConflict: "You balance work and life well, but you often lack a driving passion in both.",
        rebound: { risk: "Very High", sign: "You mold yourself into the next person's ideal partner to avoid feeling formless." },
        quietMatchDesc: "Someone who loves you for who you are, not who you can become."
    }
};

export const getAnalyzePast = (myType, theirType) => {
    if (!myType || !theirType) return "Select both types to analyze.";

    const mine = TYPE_ATTRIBUTES[myType];
    const theirs = TYPE_ATTRIBUTES[theirType];

    if (!mine || !theirs) return "Archetype data missing.";

    // Logic vs Emotion Friction
    if (mine.emotion === 0 && theirs.emotion === 2) {
        return "You tried to solve their feelings like a math problem. They felt unseen; you felt exhausted by the 'drama'.";
    }
    if (mine.emotion === 2 && theirs.emotion === 0) {
        return "You were drowning in shallow water. You wanted depth; they handed you a roadmap.";
    }

    // Structure vs Chaos Friction
    if (mine.structure === 2 && theirs.structure === 0) {
        return "Your need for order suffocated their need for flow. You became the parent; they became the rebellious teenager.";
    }
    if (mine.structure === 0 && theirs.structure === 2) {
        return "They wanted a plan. You wanted a vibe. They viewed your freedom as flakiness; you viewed their stability as a cage.";
    }

    // Risk vs Stability
    if (mine.risk === 2 && theirs.risk === 0) {
        return "You grew bored. They grew anxious. You pulled away to feel alive; they clamped down to feel safe.";
    }
    if (mine.risk === 0 && theirs.risk === 2) {
        return "Their chaos destroyed your peace. You mistook their instability for excitement until it burned you.";
    }

    // Autonomy vs Dependency (inferred)
    if (mine.autonomy === 2 && theirs.autonomy === 0) {
        return "They needed 'Us'. You needed 'Me'. The closer they got, the more you withdrew.";
    }

    // Same Type Clashes
    if (myType === theirType) {
        if (mine.risk === 2) return "Two fires burn the house down. It was electric, then it was ash.";
        if (mine.structure === 2) return "A power struggle. Two captains, no ship.";
        if (mine.emotion === 2) return "An emotional feedback loop. You drowned in each other's feelings.";
        return "It was like dating a mirror. You saw your own flaws and hated them.";
    }

    return "Misaligned timelines. You were running different races and calling it a partnership.";
};

export const getRelationshipAnalysis = (coreType, lifePath) => {
    const typeName = coreType?.name || "The Adaptive Human";
    const basicData = RELATIONSHIP_DATA[typeName] || RELATIONSHIP_DATA["default"];

    return {
        ...basicData,
        pattern: getPattern(typeName),
        needs: getNeeds(typeName),
        redFlag: getRedFlag(typeName),
        compatible: getCompatible(),
        heartbreak: getHeartbreak(),
        lateNightTruth: getTruth(typeName),
        lifePathInsight: getLifePathInsight(lifePath)
    };
};

function getPattern(type) {
    const map = {
        "The Architect": "You don't fall for potential; you fall for competence.",
        "The Strategist": "Love is high-stakes chess for you.",
        "The Deep Thinker": "You don't just date; you merge souls.",
        "The Connector": "You love through connection. You are the social glue.",
        "The Firestarter": "You don't fall for people; you fall for possibility.",
        "The Caregiver Leader": "You parent your partners. You show love by fixing.",
        "The Executor": "You manage relationships like projects.",
        "The Independent Flame": "Commitment feels like a cage to you.",
        "The Adaptive Human": "You connect fast, but commit slowly.",
    };
    return map[type] || "You seek connection.";
}

function getNeeds(type) {
    const map = {
        "The Architect": ["Intellectual challenge", "Competence", "Zero drama"],
        "The Strategist": ["Autonomy", "Mental spar partners", "Ambition"],
        "The Deep Thinker": ["Emotional safety", "Deep listening", "Solitude"],
        "The Connector": ["Validation", "Shared social energy", "Affection"],
        "The Firestarter": ["Emotional clarity", "Independence without distance", "No surveillance"],
        "The Caregiver Leader": ["Appreciation", "Loyalty", "Order"],
        "The Executor": ["Reliability", "Competence", "Direct communication"],
        "The Independent Flame": ["Total freedom", "Adventure", "Respect"],
        "The Adaptive Human": ["Flexibility", "Acceptance", "Growth"]
    };
    return map[type] || ["Understanding"];
}

function getRedFlag(type) {
    const map = {
        "The Architect": "You treat emotions like bugs to be fixed.",
        "The Strategist": "You calculate exit strategies early.",
        "The Deep Thinker": "You mind-read instead of communicating.",
        "The Connector": "You shape-shift to fit what they want.",
        "The Firestarter": "When you feel trapped, you fade instead of fighting.",
        "The Caregiver Leader": "You build resentment when they don't follow your advice.",
        "The Executor": "You prioritize being 'right' over being connected.",
        "The Independent Flame": "You ghost when things get 'heavy'.",
        "The Adaptive Human": "You mirror them until you lose yourself."
    };
    return map[type] || "Ignoring your needs.";
}

function getCompatible() {
    return ["Secure", "Stable", "Direct"];
}

function getHeartbreak() {
    return ["Chaotic", "Clingy", "Undefined"];
}

function getTruth(type) {
    const map = {
        "The Firestarter": "You don't want freedom from love. You want freedom inside it.",
        "The Architect": "Intimacy doesn't live in the brain.",
        "The Deep Thinker": "You want to be understood without explaining.",
    };
    return map[type] || "You don't need to be fixed, just seen.";
}

function getLifePathInsight(lp) {
    const map = { 5: "Your relationships are part of your journey, not your destination." };
    return map[lp] || "Your path guides unique connections.";
}
