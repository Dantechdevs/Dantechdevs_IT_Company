import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/* ===========================
   AUTH PAGES (GROUP C)
=========================== */
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import ForgotPassword from '../pages/Auth/ForgotPassword';
import ResetPassword from '../pages/Auth/ResetPassword';

/* ===========================
   DASHBOARD CORE (GROUP A)
=========================== */
import Dashboard from '../pages/Dashboard/Dashboard';
import ProjectsList from '../pages/Projects/ProjectsList';
import ProjectCreate from '../pages/Projects/ProjectCreate';
import ProjectDetails from '../pages/Projects/ProjectDetails';
import ClientsList from '../pages/Clients/ClientsList';
import ClientDetails from '../pages/Clients/ClientDetails';
import TasksList from '../pages/Tasks/TasksList';
import TaskDetails from '../pages/Tasks/TaskDetails';

/* ===========================
   BUSINESS MODULES (GROUP B)
=========================== */
import BillingList from '../pages/Billing/BillingList';
import CreateInvoice from '../pages/Billing/CreateInvoice';
import Payments from '../pages/Billing/Payments';

import StaffList from '../pages/Staff/StaffList';
import Attendance from '../pages/Staff/Attendance';
import Performance from '../pages/Staff/Performance';

import UsersList from '../pages/Users/UsersList';
import RolesList from '../pages/Roles/RolesList';

import ReportsDashboard from '../pages/Reports/ReportsDashboard';
import SystemLogs from '../pages/Logs/SystemLogs';
import Settings from '../pages/Settings/Settings';

/* ===========================
PUBLIC WEBSITE (GROUP D)
=========================== */
import Home from '../pages/Public/Home';
import About from '../pages/Public/About';
import Services from '../pages/Public/Services';
import Portfolio from '../pages/Public/Portfolio';
import Contact from '../pages/Public/Contact';
/* ===========================
PROTECTED ROUTE WRAPPER
=========================== */
function Protected({ children }) {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" replace />;
    return children;
}

/* ===========================
MAIN ROUTER
=========================== */
export default function AppRouter() {
    return (
        <Routes>

            {
/* =======================
    PUBLIC WEBSITE ROUTES
      ======================= */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />

            {/* =======================
         AUTH ROUTES
      ======================= */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot" element={<ForgotPassword />} />
            <Route path="/reset" element={<ResetPassword />} />

            {/* =======================
         PROTECTED DASHBOARD
      ======================= */}
            <Route
                path="/dashboard"
                element={
                    <Protected>
                        <Dashboard />
                    </Protected>
                }
            />

            {/* ===== PROJECTS ===== */}
            <Route
                path="/projects"
                element={
                    <Protected>
                        <ProjectsList />
                    </Protected>
                }
            />
            <Route
                path="/projects/create"
                element={
                    <Protected>
                        <ProjectCreate />
                    </Protected>
                }
            />
            <Route
                path="/projects/:id"
                element={
                    <Protected>
                        <ProjectDetails />
                    </Protected>
                }
            />

            {/* ===== CLIENTS ===== */}
            <Route
                path="/clients"
                element={
                    <Protected>
                        <ClientsList />
                    </Protected>
                }
            />
            <Route
                path="/clients/:id"
                element={
                    <Protected>
                        <ClientDetails />
                    </Protected>
                }
            />

            {/* ===== TASKS ===== */}
            <Route
                path="/tasks"
                element={
                    <Protected>
                        <TasksList />
                    </Protected>
                }
            />
            <Route
                path="/tasks/:id"
                element={
                    <Protected>
                        <TaskDetails />
                    </Protected>
                }
            />

            {/* ===== BILLING ===== */}
            <Route
                path="/billing"
                element={
                    <Protected>
                        <BillingList />
                    </Protected>
                }
            />
            <Route
                path="/billing/create"
                element={
                    <Protected>
                        <CreateInvoice />
                    </Protected>
                }
            />
            <Route
                path="/payments"
                element={
                    <Protected>
                        <Payments />
                    </Protected>
                }
            />

            {/* ===== STAFF ===== */}
            <Route
                path="/staff"
                element={
                    <Protected>
                        <StaffList />
                    </Protected>
                }
            />
            <Route
                path="/attendance"
                element={
                    <Protected>
                        <Attendance />
                    </Protected>
                }
            />
            <Route
                path="/performance"
                element={
                    <Protected>
                        <Performance />
                    </Protected>
                }
            />

            {/* ===== USERS & ROLES ===== */}
            <Route
                path="/users"
                element={
                    <Protected>
                        <UsersList />
                    </Protected>
                }
            />
            <Route
                path="/roles"
                element={
                    <Protected>
                        <RolesList />
                    </Protected>
                }
            />

            {/* ===== REPORTS ===== */}
            <Route
                path="/reports"
                element={
                    <Protected>
                        <ReportsDashboard />
                    </Protected>
                }
            />

            {/* ===== SYSTEM LOGS ===== */}
            <Route
                path="/logs"
                element={
                    <Protected>
                        <SystemLogs />
                    </Protected>
                }
            />

            {/* ===== SETTINGS ===== */}
            <Route
                path="/settings"
                element={
                    <Protected>
                        <Settings />
                    </Protected>
                }
            />

            {/* =======================
         FALLBACK
      ======================= */}
            <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
    );
}
