import React, { useState } from 'react';
import api from '../../utils/api';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');

    const submit = async e => {
        e.preventDefault();
        await api.post('/auth/forgot_password.php', { email });
        alert('OTP sent to email');
    };

    return (
        <div className="auth-container">
            <h2>Forgot Password</h2>
            <form onSubmit={submit}>
                <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
                <button>Send OTP</button>
            </form>
        </div>
    );
}
