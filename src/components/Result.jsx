import { useState } from 'react';
import { getRelationshipAnalysis, getAnalyzePast } from '../utils/relationships';

export default function Result({ result, onRetake }) {
    const [copied, setCopied] = useState(false);
    const [exType, setExType] = useState("");

    const relationships = result ? getRelationshipAnalysis(result.core, result.lifePath.number) : null;
    const pastAnalysis = exType ? getAnalyzePast(result.core?.name, exType) : "";

    const allTypes = [
        "The Architect", "The Strategist", "The Deep Thinker", "The Connector",
        "The Firestarter", "The Caregiver Leader", "The Executor", "The Independent Flame",
        "The Adaptive Human"
    ];

    const handleShare = () => {
        const text = `THE CHECKER ANALYSIS\n\nCORE: ${result.core?.name}\nSECONDARY: ${result.secondary}\nSHADOW: ${result.shadow?.mode}\nDIRECTION: ${result.core?.direction}\n\nRunning the check on myself: [URL]`;
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!result) return null;

    return (
        <div className="w-full max-w-2xl py-12 animate-fade-in text-left">
            <div className="border border-text-secondary p-8 md:p-12 relative bg-bg-primary">
                {/* Share Card Header */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-20"></div>

                <header className="mb-12 text-center">
                    <div className="text-xs font-bold tracking-[0.3em] text-text-secondary mb-4">FINAL IDENTITY SYSTEM</div>
                    <h1 className="text-4xl md:text-5xl font-bold text-accent tracking-tighter mb-4">{result.core?.name}</h1>
                    <p className="text-lg text-text-secondary italic">"{result.core?.desc}"</p>
                </header>

                <div className="space-y-12">

                    {/* Secondary Layer */}
                    <section className="flex flex-col md:flex-row md:items-baseline justify-between border-t border-gray-800 pt-6">
                        <span className="text-xs uppercase tracking-widest text-text-secondary mb-2 md:mb-0">Secondary Flavor</span>
                        <span className="text-xl font-medium text-text-primary">{result.secondary}</span>
                    </section>

                    {/* Shadow Layer */}
                    <section className="flex flex-col md:flex-row md:items-center justify-between border-t border-gray-800 pt-6">
                        <div className="mb-4 md:mb-0 md:w-1/3">
                            <span className="text-xs uppercase tracking-widest text-red-500/80 block">Shadow / Stress Mode</span>
                        </div>
                        <div className="text-left md:text-right md:w-2/3">
                            <span className="text-xl font-medium text-text-primary block">{result.shadow?.mode}</span>
                            <span className="text-sm text-text-secondary block mt-1">{result.shadow?.desc}</span>
                            <span className="text-xs text-red-400/60 block mt-2 italic">“{result.shadow?.trigger}”</span>
                        </div>
                    </section>

                    {/* Actionable Direction Layer */}
                    <section className="border-t border-gray-800 pt-8 mt-4">
                        <div className="bg-bg-secondary/30 p-6 border border-text-secondary/20 text-center">
                            <span className="text-xs uppercase tracking-widest text-accent mb-2 block">Your Directive</span>
                            <p className="text-lg font-light text-text-primary">
                                {result.core?.direction}
                            </p>
                        </div>
                    </section>

                    {/* RELATIONSHIP & LIFE DYNAMICS */}
                    <section className="border-t border-gray-800 pt-10">
                        <header className="text-center mb-8">
                            <div className="text-xs font-bold tracking-[0.3em] text-accent mb-2">RELATIONSHIP & LIFE DYNAMICS</div>
                            <p className="text-sm text-text-secondary italic">Read this when you’re being honest with yourself.</p>
                        </header>

                        <div className="space-y-8">
                            {/* Mistook For Love */}
                            <div className="bg-gray-900 border border-gray-800 p-6 text-center">
                                <span className="text-xs uppercase tracking-widest text-text-secondary block mb-2">The Hard Truth</span>
                                <p className="text-lg italic text-text-primary">"{relationships.mistookForLove}"</p>
                            </div>

                            {/* Compatibility Heat Map (Self) */}
                            {relationships.heatMap && (
                                <div className="grid grid-cols-2 gap-4 border-t border-gray-800 pt-6">
                                    <div className="text-center">
                                        <span className="text-xs uppercase text-text-secondary">Chemistry Need</span>
                                        <p className="font-bold text-accent">{relationships.heatMap.chemistry}</p>
                                    </div>
                                    <div className="text-center">
                                        <span className="text-xs uppercase text-text-secondary">Stability Need</span>
                                        <p className="font-bold text-accent">{relationships.heatMap.stability}</p>
                                    </div>
                                    <div className="text-center">
                                        <span className="text-xs uppercase text-text-secondary">Communication</span>
                                        <p className="font-bold text-accent">{relationships.heatMap.communication}</p>
                                    </div>
                                    <div className="text-center">
                                        <span className="text-xs uppercase text-text-secondary">Direction</span>
                                        <p className="font-bold text-accent">{relationships.heatMap.direction}</p>
                                    </div>
                                </div>
                            )}

                            {/* Trigger Awareness */}
                            <div className="border border-red-900/30 bg-red-900/10 p-6">
                                <span className="text-xs uppercase tracking-widest text-red-400 block mb-4">Trigger Awareness</span>
                                <ul className="space-y-2">
                                    {relationships.triggers?.map((t, i) => (
                                        <li key={i} className="text-sm text-text-primary flex items-start gap-2">
                                            <span className="text-red-500">⚠</span> {t}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <span className="text-xs uppercase tracking-widest text-text-secondary block mb-2">Your Dating Pattern</span>
                                <p className="text-md text-text-primary leading-relaxed">{relationships.pattern}</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-green-500/80 block mb-2">What You Actually Need</span>
                                    <ul className="text-sm text-text-primary space-y-1 list-disc list-inside opacity-90">
                                        {Array.isArray(relationships.needs) ? relationships.needs.map((n, i) => <li key={i}>{n}</li>) : <li>{relationships.needs}</li>}
                                    </ul>
                                </div>
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-red-500/80 block mb-2">Your Red Flag</span>
                                    <p className="text-sm text-text-primary opacity-90">{relationships.redFlag}</p>
                                </div>
                            </div>

                            {/* WHY THIS DIDN'T WORK (Tier 1) */}
                            <div className="border-t border-gray-800 pt-8">
                                <span className="text-xs uppercase tracking-widest text-accent mb-4 block text-center">Why It Didn't Work (Analysis)</span>
                                <div className="flex flex-col gap-4">
                                    <select
                                        value={exType}
                                        onChange={(e) => setExType(e.target.value)}
                                        className="w-full bg-bg-secondary border border-gray-700 text-sm p-3 text-text-primary focus:border-accent outline-none"
                                    >
                                        <option value="">Select Their Type (Guess if needed)...</option>
                                        {allTypes.map(t => (
                                            <option key={t} value={t}>{t}</option>
                                        ))}
                                    </select>

                                    {exType && (
                                        <div className="bg-bg-secondary p-4 border border-text-secondary/30 animate-fade-in">
                                            <p className="text-sm md:text-base font-medium text-text-primary leading-relaxed">
                                                "{pastAnalysis}"
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="bg-gray-900/40 p-6 border-l-2 border-accent mt-6">
                                <span className="text-xs uppercase tracking-widest text-accent block mb-2">Life Path {result.lifePath.number} × Dating</span>
                                <p className="text-md italic text-text-secondary">{relationships.lifePathInsight}</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-text-secondary block mb-2">Best Match Energy</span>
                                    <div className="flex flex-wrap gap-2">
                                        {relationships.compatible.map((c, i) => (
                                            <span key={i} className="text-xs bg-green-900/20 text-green-200/80 px-2 py-1 rounded border border-green-900/30">{c}</span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-text-secondary block mb-2">Heartbreak Risk</span>
                                    <div className="flex flex-wrap gap-2">
                                        {relationships.heartbreak.map((c, i) => (
                                            <span key={i} className="text-xs bg-red-900/20 text-red-200/80 px-2 py-1 rounded border border-red-900/30">{c}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* TIER 2 FEATURES */}

                            {/* Pattern Timeline */}
                            <div className="border border-gray-800 p-6">
                                <span className="text-xs uppercase tracking-widest text-text-secondary block mb-4 text-center">Your Relationship Cycle</span>
                                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm relative">
                                    {/* Line connector */}
                                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gray-800 -z-10"></div>

                                    {relationships.timeline?.map((step, i) => (
                                        <div key={i} className="bg-bg-primary border border-gray-700 px-3 py-1 rounded text-text-primary text-xs z-10">
                                            {step}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Love Language Reality Check */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-900/20 p-6 border border-gray-800/50">
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-text-secondary block mb-2">What You Think You Give</span>
                                    <p className="font-bold text-accent">{relationships.loveLanguage?.give}</p>
                                </div>
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-text-secondary block mb-2">The Reality</span>
                                    <p className="text-sm text-text-primary italic opacity-90">{relationships.loveLanguage?.reality}</p>
                                </div>
                            </div>

                            {/* Career Conflict */}
                            <div className="bg-red-900/5 border-l-4 border-red-900/40 p-4">
                                <span className="text-xs uppercase tracking-widest text-text-secondary block mb-1">Career × Love Conflict</span>
                                <p className="text-sm text-text-primary">{relationships.careerConflict}</p>
                            </div>

                            {/* TIER 3 EXPERIMENTAL */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-800 pt-8">
                                {/* Rebound Risk */}
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-text-secondary block mb-2">Rebound Risk: <span className={relationships.rebound?.risk === 'High' || relationships.rebound?.risk === 'Very High' ? 'text-red-500' : 'text-accent'}>{relationships.rebound?.risk}</span></span>
                                    <p className="text-sm text-text-primary opacity-80">{relationships.rebound?.sign}</p>
                                </div>
                                {/* The Quiet Match */}
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-text-secondary block mb-2">The Quiet Match</span>
                                    <p className="text-md text-text-primary font-medium">{relationships.quietMatch}</p>
                                    <p className="text-xs text-text-secondary italic mt-1">{relationships.quietMatchDesc}</p>
                                </div>
                            </div>

                            <div className="pt-6 text-center">
                                <p className="text-lg font-secondary italic text-accent opacity-90">
                                    "{relationships.lateNightTruth}"
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Numerology Basic */}
                    <section className="flex flex-col items-center border-t border-gray-800 pt-10 pb-4">
                        <span className="text-xs uppercase tracking-widest text-text-secondary mb-4">Life Path {result.lifePath.number} Meaning</span>
                        <div className="text-center">
                            <p className="text-xl text-accent font-light opacity-60">{result.lifePath.meaning}</p>
                        </div>
                    </section>

                </div>

                <footer className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-xs text-gray-600">ID: {result.id}</div>

                    <div className="flex gap-6">
                        <button onClick={handleShare} className="text-xs uppercase tracking-widest hover:text-accent transition-colors">
                            {copied ? "COPIED TO CLIPBOARD" : "SHARE RESULT"}
                        </button>
                        <button onClick={onRetake} className="text-xs uppercase tracking-widest hover:text-accent transition-colors">
                            RUN NEW CHECK
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    );
}
