import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const nav = useNavigate();
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            await login({ email, password });
            nav('/');
        } catch (err) {
            setError('Login failed');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-page">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>Sign in</h2>
                {error && <div className="error">{error}</div>}
                <label>Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
                <label>Password</label>
                <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
                <button disabled={loading} type="submit">{loading ? 'Signing in…' : 'Sign in'}</button>
            </form>
        </div>
    );
}
