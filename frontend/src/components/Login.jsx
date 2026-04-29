import { useState } from 'react';

export default function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            const data = await response.json();

            if (data.success) {
                // Save token and trigger login
                localStorage.setItem('checker_token', data.token);
                onLogin();
            } else {
                setError(data.message || 'Login failed');
            }
        } catch (err) {
            setError('Server error. Please try again later.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-8 animate-fade-in flex flex-col justify-center min-h-[50vh]">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold tracking-tighter uppercase mb-2">ACCESS TERMINAL</h1>
                <p className="text-text-secondary tracking-widest text-sm">IDENTIFY YOURSELF TO PROCEED</p>
            </div>

            {error && (
                <div className="bg-red-900/50 border border-red-500 text-red-200 p-3 rounded text-center text-sm">
                    {error}
                </div>
            )}

            <div className="space-y-2">
                <label className="text-sm uppercase tracking-widest text-text-secondary">Username</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="w-full bg-transparent border-b border-text-secondary text-2xl py-2 focus:outline-none focus:border-accent text-accent placeholder-gray-700"
                    required
                />
            </div>
            <div className="space-y-2">
                <label className="text-sm uppercase tracking-widest text-text-secondary">Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-transparent border-b border-text-secondary text-2xl py-2 focus:outline-none focus:border-accent text-accent placeholder-gray-700"
                    required
                />
            </div>
            
            <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-bg-secondary border border-text-secondary text-text-primary font-bold tracking-widest hover:bg-text-secondary hover:text-bg-primary transition-colors mt-8 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isLoading ? 'AUTHENTICATING...' : 'LOGIN'}
            </button>
            <p className="text-center text-xs text-text-secondary mt-4 opacity-50">
                Hint: admin / password
            </p>
        </form>
    );
}
