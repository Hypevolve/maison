import { Navigate, Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FileText, LogOut, LayoutDashboard } from 'lucide-react';
import { supabase } from '@/supabaseClient';

export const AdminLayout = () => {
    const { isAdmin, isLoading } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/admin/login');
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-maison-dark flex items-center justify-center">
                <div className="flex flex-col items-center gap-4 animate-pulse">
                    <div className="w-12 h-12 rounded-full bg-maison-gold/10"></div>
                    <span className="text-maison-gold text-xs uppercase tracking-widest">Loading Dashboard...</span>
                </div>
            </div>
        );
    }

    if (!isAdmin) {
        return <Navigate to="/admin/login" replace />;
    }

    return (
        <div className="flex min-h-screen bg-maison-dark font-sans">
            {/* Sidebar */}
            <aside className="w-64 border-r border-maison-gold/10 flex flex-col fixed h-full bg-maison-dark z-20">
                <div className="p-8 border-b border-maison-gold/5">
                    <h1 className="font-serif text-2xl text-maison-cream italic">Maison de MS</h1>
                    <p className="text-[10px] text-maison-gold uppercase tracking-[0.2em] mt-1">Admin Portal</p>
                </div>

                <nav className="flex-1 p-6 space-y-2">
                    <NavLink
                        to="/admin/content"
                        className={({ isActive }) => `
                            flex items-center gap-3 px-4 py-3 rounded-md text-xs uppercase tracking-widest transition-all
                            ${isActive
                                ? 'bg-maison-gold text-maison-dark font-medium shadow-[0_0_15px_rgba(230,198,139,0.2)]'
                                : 'text-maison-stone hover:text-maison-cream hover:bg-white/5'}
                        `}
                    >
                        <FileText className="w-4 h-4" />
                        <span>Content</span>
                    </NavLink>

                    {/* Add more links here later (e.g., Settings, Users) */}
                </nav>

                <div className="p-6 border-t border-maison-gold/5">
                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 px-4 py-3 text-red-300 hover:text-red-200 hover:bg-red-500/10 rounded-md text-xs uppercase tracking-widest transition-all"
                    >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 min-h-screen">
                <div className="max-w-7xl mx-auto p-8 md:p-12 lg:p-16">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
