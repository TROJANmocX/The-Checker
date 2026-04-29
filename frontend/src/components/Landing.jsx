export default function Landing({ onStart }) {
    return (
        <div className="text-center max-w-2xl animate-fade-in">
            <h1 className="text-6xl font-bold tracking-tighter mb-6 text-accent">THE CHECKER</h1>
            <p className="text-xl text-text-secondary mb-12">
                The only personality test that tells you the hard truth.<br />
                No letters. No astrology. Just who you actually are.
            </p>
            <button
                onClick={onStart}
                className="px-8 py-4 bg-accent text-bg-primary font-bold text-lg tracking-widest hover:scale-105 transition-transform cursor-pointer"
            >
                RUN THE CHECK
            </button>
        </div>
    );
}
