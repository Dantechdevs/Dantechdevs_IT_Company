import React from 'react';
import { NavLink } from 'react-router-dom';
import './sidebar.css'; // optional CSS file — create or replace with your own

export default function Sidebar() {
    return (
        <aside className="app-sidebar">
            <div className="brand">
                <img src="/src/assets/logo.png" alt="Dantechdevs" width="38" />
                <span className="brand-name">Dantechdevs</span>
            </div>

            <nav className="sidebar-nav">
                <ul>
                    <li>
                        <NavLink to="/" end>
                            Dashboard
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/projects">Projects</NavLink>
                    </li>
                    <li>
                        <NavLink to="/clients">Clients</NavLink>
                    </li>
                    <li>
                        <NavLink to="/tasks">Tasks</NavLink>
                    </li>
                    <li>
                        <NavLink to="/billing">Billing</NavLink>
                    </li>
                    <li>
                        <NavLink to="/staff">Staff</NavLink>
                    </li>
                    <li>
                        <NavLink to="/reports">Reports</NavLink>
                    </li>
                    <li>
                        <NavLink to="/settings">Settings</NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
}
