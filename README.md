Setup instructions:
1. Create a MySQL database named `dantechdevs` and import `db.sql`.
2. Update `backend/config/db.php` with your DB credentials.
3. Update $JWT_SECRET in `backend/utils/auth.php` and the secret used in `api/auth/login.php` (keep them identical).
4. Host the `backend/` folder on a PHP-enabled server (Apache/Nginx/PHP-FPM). Ensure `index.php` is reachable at the API base.
5. Point the frontend axios baseURL (`src/utils/api.js`) to your API endpoint (e.g. http://localhost/backend/api).

Security notes:
- This JWT helper is intentionally minimal. For production, use a well-tested JWT library (firebase/php-jwt) and store secrets in environment variables.
- Use HTTPS in production.

Frontend (React + Vite)
frontend/
├── public/
│   └── index.html
│
├── src/
│   ├── assets/
│   │   ├── logo.png
│   │   ├── icons/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Topbar.jsx
│   │   ├── StatsCard.jsx
│   │   ├── QuickActionCard.jsx
│   │   ├── NotificationBell.jsx
│   │   ├── ProfileDropdown.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── LoadingSpinner.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard/
│   │   │   └── Dashboard.jsx
│   │   │
│   │   ├── Projects/
│   │   │   ├── ProjectsList.jsx
│   │   │   ├── ProjectCreate.jsx
│   │   │   └── ProjectDetails.jsx
│   │   │
│   │   ├── Clients/
│   │   │   ├── ClientsList.jsx
│   │   │   └── ClientDetails.jsx
│   │   │
│   │   ├── Tasks/
│   │   │   ├── TasksList.jsx
│   │   │   └── TaskDetails.jsx
│   │   │
│   │   ├── Services/
│   │   │   ├── WebsiteServices.jsx
│   │   │   ├── SoftwareServices.jsx
│   │   │   └── HostingServices.jsx
│   │   │
│   │   ├── Billing/
│   │   │   ├── InvoicesList.jsx
│   │   │   ├── CreateInvoice.jsx
│   │   │   └── Payments.jsx
│   │   │
│   │   ├── Users/
│   │   │   ├── UsersList.jsx
│   │   │   └── Roles.jsx
│   │   │
│   │   ├── Staff/
│   │   │   ├── StaffList.jsx
│   │   │   ├── Attendance.jsx
│   │   │   └── Performance.jsx
│   │   │
│   │   ├── Reports/
│   │   │   └── Reports.jsx
│   │   │
│   │   ├── Logs/
│   │   │   ├── ActivityLogs.jsx
│   │   │   └── LoginLogs.jsx
│   │   │
│   │   ├── Settings/
│   │   │   └── Settings.jsx
│   │   │
│   │   └── Auth/
│   │       ├── Login.jsx
│   │       └── Register.jsx
│   │
│   ├── routes/
│   │   └── AppRouter.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── utils/
│   │   ├── api.js
│   │   └── formatDate.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
└── vite.config.js
Backend (Core PHP API)
backend/
├── config/
│   └── db.php
│
├── utils/
│   ├── jwt.php
│   ├── response.php
│   └── auth.php
│
├── api/
│   ├── auth/
│   │   ├── login.php
│   │   └── register.php
│   │
│   ├── projects/
│   │   ├── get_projects.php
│   │   ├── create_project.php
│   │   ├── update_project.php
│   │   └── delete_project.php
│   │
│   ├── clients/
│   │   ├── get_clients.php
│   │   ├── create_client.php
│   │   └── update_client.php
│   │
│   ├── tasks/
│   │   ├── get_tasks.php
│   │   ├── add_task.php
│   │   └── update_task.php
│   │
│   ├── services/
│   │   ├── get_services.php
│   │   └── add_service.php
│   │
│   ├── billing/
│   │   ├── get_invoices.php
│   │   ├── create_invoice.php
│   │   └── process_payment.php
│   │
│   ├── users/
│   │   ├── get_users.php
│   │   ├── update_user_role.php
│   │   └── deactivate_user.php
│   │
│   ├── staff/
│   │   ├── get_staff.php
│   │   ├── add_staff.php
│   │   └── attendance.php
│   │
│   ├── reports/
│   │   └── get_report.php
│   │
│   ├── logs/
│   │   ├── activity_logs.php
│   │   └── login_logs.php
│
├── uploads/
│   ├── invoices/
│   └── project_files/
│
├── db.sql
└── index.php
