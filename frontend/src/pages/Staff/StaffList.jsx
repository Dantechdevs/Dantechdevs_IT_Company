import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import api from '../../utils/api';

export default function StaffList() {
    const [staff, setStaff] = useState([]);

    useEffect(() => {
        api.get('/staff/get_staff.php').then(res => {
            setStaff(res.data.staff || []);
        });
    }, []);

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />
                <main className="content">
                    <h2>Staff Members</h2>

                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Full Name</th>
                                <th>Role</th>
                                <th>Phone</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {staff.map((s, i) => (
                                <tr key={s.id}>
                                    <td>{i + 1}</td>
                                    <td>{s.full_name}</td>
                                    <td>{s.role}</td>
                                    <td>{s.phone}</td>
                                    <td>{s.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </main>
            </div>
        </div>
    );
}
