import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // Don't show on main dashboard if you want a cleaner look, 
  // but usually it's helpful.
  
  const PATH_TRANSLATIONS: Record<string, string> = {
    content: 'Sadržaj',
    orders: 'Narudžbe',
    products: 'Proizvodi',
    new: 'Novo'
  };

  return (
    <nav className="flex items-center space-x-2 text-[10px] uppercase tracking-ultra text-maison-stone/60 mb-8 select-none">
      <Link 
        to="/admin" 
        className="hover:text-maison-gold transition-colors flex items-center gap-1.5 group"
      >
        <Home size={10} className="group-hover:scale-110 transition-transform" />
        <span>Admin</span>
      </Link>
      
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        
        // Skip 'admin' as we already have it
        if (value.toLowerCase() === 'admin') return null;

        const displayName = PATH_TRANSLATIONS[value.toLowerCase()] || value.replace(/-/g, ' ');

        return (
          <React.Fragment key={to}>
            <ChevronRight size={10} className="opacity-40" />
            {last ? (
              <span className="text-maison-gold font-medium">
                {displayName}
              </span>
            ) : (
              <Link 
                to={to} 
                className="hover:text-maison-gold transition-colors"
              >
                {displayName}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
