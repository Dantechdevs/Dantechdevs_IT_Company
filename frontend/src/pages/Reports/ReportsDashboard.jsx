import React from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';

export default function ReportsDashboard() {
    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />

                <main className="content">
                    <h2>Reports & Analytics</h2>

                    <div className="grid-cards">
                        <div className="card">Projects Report</div>
                        <div className="card">Billing Report</div>
                        <div className="card">Staff Performance</div>
                        <div className="card">System Usage</div>
                    </div>
                </main>
            </div>
        </div>
    );
}
