import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import api from '../../utils/api';

export default function RolesList() {
    const [roles, setRoles] = useState([]);

    useEffect(() => {
        api.get('/roles/get_roles.php').then(res => {
            setRoles(res.data.roles || []);
        });
    }, []);

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />
                <main className="content">
                    <h2>System Roles</h2>

                    <ul className="list-box">
                        {roles.map(r => (
                            <li key={r.id}>{r.role_name}</li>
                        ))}
                    </ul>
                </main>
            </div>
        </div>
    );
}
