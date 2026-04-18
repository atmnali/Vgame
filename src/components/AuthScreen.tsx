import React, { useState } from 'react';
import { saveUser, type User } from '../services/auth';

interface AuthProps {
    onLogin: (user: User) => void;
}

export function AuthScreen({ onLogin }: AuthProps) {
    const [isRegistering, setIsRegistering] = useState(false);
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!email || !password || (isRegistering && !username)) {
            setError('Please fill in all fields');
            return;
        }

        // In a real app, we'd validate against a backend.
        // For now, we simulate success and just store the user.
        const user: User = { email, username: isRegistering ? username : email.split('@')[0] };
        saveUser(user);
        onLogin(user);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Vgame</h1>
                <h2>{isRegistering ? 'Register Commander' : 'Login'}</h2>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="commander@starconquest.com"
                        />
                    </div>

                    {isRegistering && (
                        <div className="form-group">
                            <label>Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                placeholder="CommanderName"
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="auth-btn">
                        {isRegistering ? 'Register' : 'Login'}
                    </button>
                </form>

                <p className="switch-mode">
                    {isRegistering ? 'Already have an account?' : "New to the galaxy?"}
                    <button
                        type="button"
                        className="link-btn"
                        onClick={() => setIsRegistering(!isRegistering)}
                    >
                        {isRegistering ? 'Login here' : 'Register here'}
                    </button>
                </p>
            </div>
        </div>
    );
}
