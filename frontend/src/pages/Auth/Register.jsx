import React, { useState } from 'react';
import api from '../../utils/api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
    const [form, setForm] = useState({ full_name: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const nav = useNavigate();

    async function submit(e) {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/auth/register.php', form);
            nav('/login');
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-page">
            <form className="auth-form" onSubmit={submit}>
                <h2>Create Account</h2>
                <label>Full name</label>
                <input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
                <label>Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                <label>Password</label>
                <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                <button disabled={loading} type="submit">{loading ? 'Creating…' : 'Create Account'}</button>
            </form>
        </div>
    );
}
