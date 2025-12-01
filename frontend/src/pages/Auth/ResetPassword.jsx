import React, { useState } from 'react';
import api from '../../utils/api';

export default function ResetPassword() {
    const [data, setData] = useState({});

    const reset = async e => {
        e.preventDefault();
        await api.post('/auth/reset_password.php', data);
        alert('Password Reset Successful');
    };

    return (
        <div className="auth-container">
            <h2>Reset Password</h2>

            <form onSubmit={reset}>
                <input placeholder="OTP" onChange={e => setData({ ...data, otp: e.target.value })} />
                <input type="password" placeholder="New Password" onChange={e => setData({ ...data, password: e.target.value })} />
                <button>Reset</button>
            </form>
        </div>
    );
}
