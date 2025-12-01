import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import api from '../../utils/api';

export default function TasksList() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        api.get('/tasks/get_tasks.php').then(res => {
            setTasks(res.data.tasks || []);
        });
    }, []);

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />

                <main className="content">
                    <h2>Tasks</h2>

                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Task</th>
                                <th>Project</th>
                                <th>Status</th>
                                <th>Due</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.map((t, i) => (
                                <tr key={t.id}>
                                    <td>{i + 1}</td>
                                    <td>{t.title}</td>
                                    <td>{t.project_name}</td>
                                    <td>{t.status}</td>
                                    <td>{t.due_date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </main>
            </div>
        </div>
    );
}
