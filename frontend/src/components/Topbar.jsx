import React from 'react';
import NotificationBell from './NotificationBell';
import ProfileDropdown from './ProfileDropdown';
import ThemeToggle from './ThemeToggle';

export default function Topbar() {
    return (
        <header className="app-topbar">
            <div className="left">
                <h3 className="app-title">Dantechdevs — Dashboard</h3>
            </div>
            <div className="right">
                <ThemeToggle />
                <NotificationBell />
                <ProfileDropdown />
            </div>
        </header>
    );
}
