import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function ProfileDropdown() {
    const { user, logout } = useAuth();

    return (
        <div className="profile-dropdown">
            <div className="profile-name">{user?.full_name || 'User'}</div>
            <div className="profile-actions">
                <button onClick={() => logout()}>Logout</button>
            </div>
        </div>
    );
}
