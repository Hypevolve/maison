import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const AdminLayout = () => {
    const { isAdmin, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-lg">Loading...</div>
            </div>
        );
    }

    return isAdmin ? (
        <div className="min-h-screen bg-gray-50">
            <Outlet />
        </div>
    ) : (
        <Navigate to="/admin/login" replace />
    );
};
