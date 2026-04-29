import { useState, useEffect } from 'react';

export default function Analyzing() {
    const [text, setText] = useState("CALCULATING VECTORS");

    useEffect(() => {
        const messages = [
            "Detecting cognitive bias...",
            "Cross-checking behavioral patterns...",
            "Resolving internal contradictions...",
            "Mapping shadow archetypes...",
            "Finalizing identity matrix..."
        ];

        let i = 0;
        const interval = setInterval(() => {
            setText(messages[i]);
            i = (i + 1) % messages.length;
        }, 600);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="text-center w-full max-w-md">
            <div className="mb-8 relative h-1 bg-gray-800 w-full overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-1/3 bg-accent animate-[slide_1s_ease-in-out_infinite]"></div>
            </div>

            <div className="text-2xl font-light tracking-widest animate-pulse min-h-[40px]">
                {text}
            </div>
        </div>
    );
}
