import React, { useState } from 'react';
import api from '../../utils/api';

export default function OtpVerify() {
    const [otp, setOtp] = useState('');

    const verify = async e => {
        e.preventDefault();
        await api.post('/auth/verify_otp.php', { otp });
        alert('OTP Verified');
    };

    return (
        <div className="auth-container">
            <h2>OTP Verification</h2>
            <form onSubmit={verify}>
                <input placeholder="Enter OTP" onChange={e => setOtp(e.target.value)} />
                <button>Verify</button>
            </form>
        </div>
    );
}
