export default function Intake({ name, setName, dob, setDob, onSubmit }) {
    return (
        <form onSubmit={onSubmit} className="w-full max-w-md space-y-8 animate-fade-in">
            <div className="space-y-2">
                <label className="text-sm uppercase tracking-widest text-text-secondary">Identify Yourself</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="First Name"
                    className="w-full bg-transparent border-b border-text-secondary text-3xl py-2 focus:outline-none focus:border-accent text-accent placeholder-gray-700"
                    required
                />
            </div>
            <div className="space-y-2">
                <label className="text-sm uppercase tracking-widest text-text-secondary">Date of Birth (For Pattern Analysis)</label>
                <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-transparent border-b border-text-secondary text-xl py-2 focus:outline-none focus:border-accent text-accent"
                    required
                />
            </div>
            <button
                type="submit"
                className="w-full py-4 bg-bg-secondary border border-text-secondary text-text-primary font-bold tracking-widest hover:bg-text-secondary hover:text-bg-primary transition-colors mt-8 cursor-pointer"
            >
                BEGIN ANALYSIS
            </button>
        </form>
    );
}
