import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import api from '../../utils/api';

export default function UsersList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        api.get('/users/get_users.php').then(res => {
            setUsers(res.data.users || []);
        });
    }, []);

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />
                <main className="content">
                    <h2>System Users</h2>

                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Username</th>
                                <th>Role</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u, i) => (
                                <tr key={u.id}>
                                    <td>{i + 1}</td>
                                    <td>{u.username}</td>
                                    <td>{u.role}</td>
                                    <td>{u.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </main>
            </div>
        </div>
    );
}
