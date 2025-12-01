import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import api from '../../utils/api';

export default function ProjectsList() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProjects() {
            try {
                const res = await api.get('/projects/get_projects.php');
                setProjects(res.data.projects || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchProjects();
    }, []);

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />

                <main className="content">
                    <h2>Projects</h2>

                    <a href="/projects/new" className="btn-primary">+ New Project</a>

                    {loading ? (
                        <p>Loading...</p>
                    ) : (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Project</th>
                                    <th>Client</th>
                                    <th>Status</th>
                                    <th>Start</th>
                                </tr>
                            </thead>
                            <tbody>
                                {projects.length === 0 ? (
                                    <tr><td colSpan="5">No projects found</td></tr>
                                ) : (
                                    projects.map((p, i) => (
                                        <tr key={p.id}>
                                            <td>{i + 1}</td>
                                            <td>
                                                <a href={`/projects/${p.id}`}>{p.project_name}</a>
                                            </td>
                                            <td>{p.client_name}</td>
                                            <td>{p.status}</td>
                                            <td>{p.start_date}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    )}
                </main>
            </div>
        </div>
    );
}
