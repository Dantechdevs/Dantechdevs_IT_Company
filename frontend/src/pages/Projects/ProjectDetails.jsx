import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import api from '../../utils/api';

export default function ProjectDetails() {
    const { id } = useParams();
    const [project, setProject] = useState(null);

    useEffect(() => {
        api.get(`/projects/get_projects.php?id=${id}`).then(res => {
            setProject(res.data.project);
        });
    }, [id]);

    if (!project) return <p>Loading...</p>;

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />

                <main className="content">
                    <h2>{project.project_name}</h2>
                    <p><b>Client:</b> {project.client_name}</p>
                    <p><b>Status:</b> {project.status}</p>
                    <p><b>Start:</b> {project.start_date}</p>
                    <p><b>End:</b> {project.end_date}</p>
                    <p><b>Description:</b> {project.description}</p>
                </main>
            </div>
        </div>
    );
}
