export function calculateLifePath(dob) {
    // dob format: YYYY-MM-DD
    if (!dob) return null;

    const cleanDob = dob.replace(/-/g, '');
    if (cleanDob.length === 0) return null;

    let sum = 0;
    for (let char of cleanDob) {
        sum += parseInt(char, 10);
    }

    // Reduce to single digit (except 11, 22, 33 - Master Numbers)
    while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
        let tempSum = 0;
        const digits = sum.toString().split('');
        digits.forEach(d => tempSum += parseInt(d, 10));
        sum = tempSum;
    }

    return sum;
}

export const NUMEROLOGY_MEANINGS = {
    1: "The Leader. Independence isn’t a choice for you; it’s a requirement for survival.",
    2: "The Peacemaker. You understand that harmony is harder to build than conflict.",
    3: "The Creative. Expression is your oxygen. Silence suffocates you.",
    4: "The Builder. You don’t just work hard; you build things that outlast you.",
    5: "The Adventurer. Your adaptability isn’t accidental. It’s the core of how you evolve.",
    6: "The Nurturer. Responsibility finds you because you’re the only one who can carry it.",
    7: "The Seeker. You ask questions that make others uncomfortable because the truth matters more.",
    8: "The Powerhouse. Ambition is your engine. Don't apologize for wanting to win.",
    9: "The Humanitarian. You feel the world’s pain, but you also have the power to heal it.",
    11: "The Master Intuitive. You see things before they happen. Trust that terrifying instinct.",
    22: "The Master Builder. You have the vision of a dreamer and the hands of a mason.",
    33: "The Master Teacher. Your life is the lesson. Lead with the wisdom you’ve earned."
};
