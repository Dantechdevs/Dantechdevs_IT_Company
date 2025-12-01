import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import api from '../../utils/api';

export default function ClientsList() {
    const [clients, setClients] = useState([]);

    useEffect(() => {
        api.get('/clients/get_clients.php').then(res => {
            setClients(res.data.clients || []);
        });
    }, []);

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />

                <main className="content">
                    <h2>Clients</h2>

                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Company</th>
                                <th>Email</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clients.map((c, i) => (
                                <tr key={c.id}>
                                    <td>{i + 1}</td>
                                    <td>
                                        <a href={`/clients/${c.id}`}>{c.company_name}</a>
                                    </td>
                                    <td>{c.email}</td>
                                    <td>{c.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </main>
            </div>
        </div>
    );
}
