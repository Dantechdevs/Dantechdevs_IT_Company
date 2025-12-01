import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import StatsCard from '../../components/StatsCard';
import QuickActionCard from '../../components/QuickActionCard';
import api from '../../utils/api';

export default function Dashboard() {
    const [stats, setStats] = useState({
        clients: 0,
        projects: 0,
        activeProjects: 0,
        revenueThisMonth: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                const res = await api.get('/dashboard/stats.php'); // implement backend endpoint
                setStats(res.data.stats);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />

                <main className="content">
                    <section className="welcome">
                        <h1>Welcome Back, Dantechdevs!</h1>
                        <p>Here's a snapshot of your operations today.</p>
                    </section>

                    <section className="quick-actions">
                        <QuickActionCard title="New Project" onClick={() => (location.href = '/projects/new')} />
                        <QuickActionCard title="New Client" onClick={() => (location.href = '/clients/new')} />
                        <QuickActionCard title="Create Invoice" onClick={() => (location.href = '/billing/new')} />
                        <QuickActionCard title="New Task" onClick={() => (location.href = '/tasks/new')} />
                    </section>

                    <section className="stats-grid">
                        <StatsCard title="Active Clients" value={loading ? '—' : stats.clients} />
                        <StatsCard title="Total Projects" value={loading ? '—' : stats.projects} />
                        <StatsCard title="Active Projects" value={loading ? '—' : stats.activeProjects} />
                        <StatsCard title="Revenue This Month" value={loading ? '—' : `KES ${stats.revenueThisMonth}`} />
                    </section>

                    {/* more widgets and activity list would go here */}
                </main>
            </div>
        </div>
    );
}
