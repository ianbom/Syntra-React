import { createBrowserRouter, Navigate } from 'react-router-dom';
import { LoginPage } from '../pages/auth';
import { DashboardPage, DocumentsPage, UsersPage } from '../pages/admin';
import { AdminLayout } from '../components/layouts';
import { GuestGuard, AdminGuard } from '../middleware';

export const router = createBrowserRouter([
    // Auth Routes (Guest only)
    {
        path: '/login',
        element: (
            <GuestGuard>
                <LoginPage />
            </GuestGuard>
        ),
    },

    // Admin Routes (Admin only)
    {
        path: '/admin',
        element: (
            <AdminGuard>
                <AdminLayout />
            </AdminGuard>
        ),
        children: [
            {
                index: true,
                element: <Navigate to="/admin/dashboard" replace />,
            },
            {
                path: 'dashboard',
                element: <DashboardPage />,
            },
            {
                path: 'documents',
                element: <DocumentsPage />,
            },
            {
                path: 'users',
                element: <UsersPage />,
            },
        ],
    },

    // Default redirect
    {
        path: '/',
        element: <Navigate to="/login" replace />,
    },

    // 404 - Not Found
    {
        path: '*',
        element: (
            <div className="flex min-h-screen items-center justify-center bg-background-dark text-white">
                <div className="text-center">
                    <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
                    <p className="text-white/50">Page not found</p>
                </div>
            </div>
        ),
    },
]);
