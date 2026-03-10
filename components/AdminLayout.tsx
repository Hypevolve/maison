import { Navigate, Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FileText, LogOut, LayoutDashboard, ShoppingCart, Package } from 'lucide-react';
import { supabase } from '@/supabaseClient';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Breadcrumbs } from '../pages/Admin/components/Breadcrumbs';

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
                    <span className="text-maison-gold text-xs uppercase tracking-widest">Učitavanje nadzorne ploče...</span>
                </div>
            </div>
        );
    }

    if (!isAdmin) {
        return <Navigate to="/admin/login" replace />;
    }

    const navLinkClass = ({ isActive }: { isActive: boolean }) => `
        flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-section transition-all relative group
        ${isActive
            ? 'text-maison-gold'
            : 'text-maison-stone hover:text-maison-cream'}
    `;

    return (
        <div className="flex min-h-screen bg-maison-dark font-sans selection:bg-maison-gold selection:text-maison-dark">
            {/* Atmospheric glow */}
            <div className="fixed top-0 right-0 w-[40vw] h-[40vw] bg-maison-gold/2 rounded-full blur-[120px] pointer-events-none" />

            {/* Sidebar */}
            <aside className="w-64 border-r border-maison-gold/10 flex flex-col fixed h-full bg-maison-dark/95 backdrop-blur-md z-20">
                {/* Logo */}
                <div className="p-10 border-b border-maison-gold/5 flex flex-col group/logo cursor-pointer" onClick={() => navigate('/admin')}>
                    <h1 className="font-serif text-2xl text-maison-cream italic mb-1 group-hover/logo:text-maison-gold transition-colors duration-500">Maison</h1>
                    <div className="flex items-center gap-2">
                        <span className="h-[1px] w-4 bg-maison-gold/40 group-hover/logo:w-6 transition-all duration-500" />
                        <p className="text-[9px] text-maison-gold uppercase tracking-ultra">Admin Portal</p>
                    </div>
                </div>

                <nav className="flex-1 p-6 space-y-1 overflow-y-auto custom-scrollbar">
                    {/* Overview */}
                    <div className="mb-2">
                        <p className="text-[8px] uppercase tracking-ultra text-maison-stone/30 px-4 mb-2">Općenito</p>
                        <NavLink to="/admin" end className={navLinkClass}>
                            {({ isActive }) => (
                                <>
                                    <LayoutDashboard className={cn("w-4 h-4 transition-colors", isActive ? "text-maison-gold" : "text-maison-stone/60 group-hover:text-maison-cream")} />
                                    <span>Pregled</span>
                                    {isActive && (
                                        <motion.div 
                                            layoutId="nav-indicator"
                                            className="absolute left-0 w-[2px] h-4 bg-maison-gold rounded-full"
                                        />
                                    )}
                                </>
                            )}
                        </NavLink>
                    </div>

                    {/* Content Section */}
                    <div className="pt-6 pb-2">
                        <p className="text-[8px] uppercase tracking-ultra text-maison-stone/30 px-4 mb-2">Sadržaj</p>
                        <NavLink to="/admin/content" className={navLinkClass}>
                            {({ isActive }) => (
                                <>
                                    <FileText className={cn("w-4 h-4 transition-colors", isActive ? "text-maison-gold" : "text-maison-stone/60 group-hover:text-maison-cream")} />
                                    <span>Blog objave</span>
                                    {isActive && (
                                        <motion.div 
                                            layoutId="nav-indicator"
                                            className="absolute left-0 w-[2px] h-4 bg-maison-gold rounded-full"
                                        />
                                    )}
                                </>
                            )}
                        </NavLink>
                    </div>

                    {/* Shop Section */}
                    <div className="pt-6 pb-2">
                        <p className="text-[8px] uppercase tracking-ultra text-maison-stone/30 px-4 mb-2">Trgovina</p>
                        <div className="space-y-1">
                            <NavLink to="/admin/orders" className={navLinkClass}>
                                {({ isActive }) => (
                                    <>
                                        <ShoppingCart className={cn("w-4 h-4 transition-colors", isActive ? "text-maison-gold" : "text-maison-stone/60 group-hover:text-maison-cream")} />
                                        <span>Narudžbe</span>
                                        {isActive && (
                                            <motion.div 
                                                layoutId="nav-indicator"
                                                className="absolute left-0 w-[2px] h-4 bg-maison-gold rounded-full"
                                            />
                                        )}
                                    </>
                                )}
                            </NavLink>
                            <NavLink to="/admin/products" className={navLinkClass}>
                                {({ isActive }) => (
                                    <>
                                        <Package className={cn("w-4 h-4 transition-colors", isActive ? "text-maison-gold" : "text-maison-stone/60 group-hover:text-maison-cream")} />
                                        <span>Proizvodi</span>
                                        {isActive && (
                                            <motion.div 
                                                layoutId="nav-indicator"
                                                className="absolute left-0 w-[2px] h-4 bg-maison-gold rounded-full"
                                            />
                                        )}
                                    </>
                                )}
                            </NavLink>
                        </div>
                    </div>
                </nav>

                {/* Logout */}
                <div className="p-6 border-t border-maison-gold/5">
                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 px-4 py-3 text-red-400/60 hover:text-red-400 hover:bg-red-500/5 rounded-md text-[10px] uppercase tracking-ultra transition-all border border-transparent hover:border-red-500/10"
                    >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Odjava</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 min-h-screen relative">
                <div className="max-w-7xl mx-auto p-12 lg:p-16">
                    <Breadcrumbs />
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
