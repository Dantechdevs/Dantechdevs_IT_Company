import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import api from '../../utils/api';

export default function BillingList() {
    const [invoices, setInvoices] = useState([]);

    useEffect(() => {
        api.get('/billing/get_invoices.php').then(res => {
            setInvoices(res.data.invoices || []);
        });
    }, []);

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-area">
                <Topbar />
                <main className="content">
                    <h2>Billing & Invoices</h2>

                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Client</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoices.map((b, i) => (
                                <tr key={b.id}>
                                    <td>{i + 1}</td>
                                    <td>{b.client_name}</td>
                                    <td>Ksh {b.amount}</td>
                                    <td>{b.status}</td>
                                    <td>{b.invoice_date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </main>
            </div>
        </div>
    );
}
