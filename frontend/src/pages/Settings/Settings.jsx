import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';

export default function Settings() {
    const [company, setCompany] = useState('');

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />
                <main className="content">
                    <h2>System Settings</h2>

                    <label>Company Name</label>
                    <input value={company} onChange={e => setCompany(e.target.value)} />

                    <button className="btn-primary">Save Settings</button>
                </main>
            </div>
        </div>
    );
}
