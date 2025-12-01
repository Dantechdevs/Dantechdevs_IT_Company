import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import api from '../../utils/api';

export default function ClientDetails() {
    const { id } = useParams();
    const [client, setClient] = useState(null);

    useEffect(() => {
        api.get(`/clients/get_clients.php?id=${id}`).then(res => {
            setClient(res.data.client);
        });
    }, [id]);

    if (!client) return <p>Loading...</p>;

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />

                <main className="content">
                    <h2>{client.company_name}</h2>
                    <p><b>Client Name:</b> {client.client_name}</p>
                    <p><b>Email:</b> {client.email}</p>
                    <p><b>Phone:</b> {client.phone}</p>
                    <p><b>Status:</b> {client.status}</p>
                </main>
            </div>
        </div>
    );
}
