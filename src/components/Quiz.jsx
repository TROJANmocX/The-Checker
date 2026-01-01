export default function Quiz({
    currentQuestionIndex,
    totalQuestions,
    question,
    onAnswer
}) {
    const options = [
        { label: "Strongly Disagree", score: 1, color: "bg-red-900/40 border-red-900/60" },
        { label: "Disagree", score: 2, color: "bg-red-900/20 border-red-900/40" },
        { label: "Neutral", score: 3, color: "bg-gray-800/50 border-gray-700" },
        { label: "Agree", score: 4, color: "bg-green-900/20 border-green-900/40" },
        { label: "Strongly Agree", score: 5, color: "bg-green-900/40 border-green-900/60" }
    ];

    return (
        <div className="w-full max-w-xl animate-fade-in text-center">
            <div className="flex justify-between text-xs uppercase tracking-widest text-text-secondary mb-8">
                <span>Question {currentQuestionIndex + 1} / {totalQuestions}</span>
                <span>Analyzing...</span>
            </div>

            <h2 className="text-3xl font-medium leading-tight mb-12 min-h-[120px] flex items-center justify-center">
                {question.text}
            </h2>

            <div className="flex flex-col gap-3">
                {options.map((opt) => (
                    <button
                        key={opt.score}
                        onClick={() => onAnswer(opt.score)}
                        className={`w-full p-4 border transition-all text-sm uppercase tracking-widest hover:brightness-125 cursor-pointer ${opt.color}`}
                    >
                        {opt.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
