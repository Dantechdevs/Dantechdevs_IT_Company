import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import api from '../../utils/api';

export default function SystemLogs() {
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        api.get('/logs/get_logs.php').then(res => {
            setLogs(res.data.logs || []);
        });
    }, []);

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />
                <main className="content">
                    <h2>System Logs</h2>

                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>User</th>
                                <th>Action</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map((l, i) => (
                                <tr key={l.id}>
                                    <td>{i + 1}</td>
                                    <td>{l.username}</td>
                                    <td>{l.action}</td>
                                    <td>{l.created_at}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </main>
            </div>
        </div>
    );
}
