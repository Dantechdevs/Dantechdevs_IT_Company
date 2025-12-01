import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from '../pages/Dashboard/Dashboard';
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import ProjectsList from '../pages/Projects/ProjectsList';
import ClientsList from '../pages/Clients/ClientsList';
import { useAuth } from '../context/AuthContext';

/**
 * Basic router with a protected route wrapper.
 * Expand with lazy loading and route-level code splitting later.
 */

function Protected({ children }) {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" replace />;
    return children;
}

export default function AppRouter() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
                path="/"
                element={
                    <Protected>
                        <Dashboard />
                    </Protected>
                }
            />

            <Route
                path="/projects"
                element={
                    <Protected>
                        <ProjectsList />
                    </Protected>
                }
            />

            <Route
                path="/clients"
                element={
                    <Protected>
                        <ClientsList />
                    </Protected>
                }
            />

            {/* placeholder for many other routes (tasks, billing, users, etc) */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
