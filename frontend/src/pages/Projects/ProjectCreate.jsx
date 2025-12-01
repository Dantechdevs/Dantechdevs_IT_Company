import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import api from '../../utils/api';

export default function ProjectCreate() {
    const [clients, setClients] = useState([]);
    const [form, setForm] = useState({
        project_name: '',
        client_id: '',
        start_date: '',
        end_date: '',
        description: ''
    });

    useEffect(() => {
        api.get('/clients/get_clients.php').then(res => {
            setClients(res.data.clients || []);
        });
    }, []);

    async function submit(e) {
        e.preventDefault();
        await api.post('/projects/create_project.php', form);
        window.location.href = '/projects';
    }

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />

                <main className="content">
                    <h2>Create Project</h2>

                    <form onSubmit={submit} className="form-box">
                        <label>Project Name</label>
                        <input required onChange={e => setForm({ ...form, project_name: e.target.value })} />

                        <label>Client</label>
                        <select required onChange={e => setForm({ ...form, client_id: e.target.value })}>
                            <option value="">Select Client</option>
                            {clients.map(c => (
                                <option key={c.id} value={c.id}>{c.company_name}</option>
                            ))}
                        </select>

                        <label>Start Date</label>
                        <input type="date" onChange={e => setForm({ ...form, start_date: e.target.value })} />

                        <label>End Date</label>
                        <input type="date" onChange={e => setForm({ ...form, end_date: e.target.value })} />

                        <label>Description</label>
                        <textarea onChange={e => setForm({ ...form, description: e.target.value })}></textarea>

                        <button className="btn-primary">Save Project</button>
                    </form>
                </main>
            </div>
        </div>
    );
}
