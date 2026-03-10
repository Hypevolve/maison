import React, { useState, useEffect, useRef } from 'react';
import { Mail, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '../constants';
import { useCart } from '../contexts/CartContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const ticking = useRef(false);
  const { cartCount, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getHref = (href: string) => {
    if (href.startsWith('#')) {
      return location.pathname === '/' ? href : `/${href}`;
    }
    return href;
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isScrolled
          ? 'py-4 bg-maison-dark/90 backdrop-blur-sm md:bg-maison-dark/80 md:backdrop-blur-md'
          : 'py-8 md:py-12 bg-transparent'
          }`}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex justify-between items-center">

          {/* Menu Trigger */}
          <button
            onClick={() => setIsMenuOpen(true)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
            aria-controls="mobile-menu"
            className="group flex items-center space-x-3 text-maison-cream hover:text-maison-gold transition-colors"
          >
            <div className="flex flex-col space-y-1.5 w-6" aria-hidden="true">
              <span className="w-full h-[1px] bg-current transform origin-right transition-transform duration-500 group-hover:scale-x-75"></span>
              <span className="w-3/4 h-[1px] bg-current transform origin-right transition-transform duration-500 group-hover:scale-x-100"></span>
            </div>
            <span className="hidden md:inline-block text-[10px] uppercase tracking-ultra font-medium">Meni</span>
          </button>

          {/* Brand Logo - Centered */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <Link to="/" className="block group">
              <span className="font-serif text-2xl md:text-3xl tracking-[0.15em] text-maison-cream group-hover:text-maison-gold transition-colors duration-500">
                MAISON <span className="text-sm italic font-light text-maison-gold">de</span> MS
              </span>
            </Link>
          </div>

          {/* Contact and Cart Links */}
          <div className="flex items-center space-x-6 md:space-x-8">
            <Link to="/contact" className="hidden md:flex items-center space-x-3 text-maison-cream hover:text-maison-gold transition-colors">
              <span className="text-[10px] uppercase tracking-ultra font-medium">Kontakt</span>
              <Mail size={18} strokeWidth={0.75} />
            </Link>
            
            <button 
              onClick={openCart}
              className="relative flex items-center text-maison-cream hover:text-maison-gold transition-colors"
              aria-label="Kupovina"
            >
              <ShoppingBag size={20} strokeWidth={1} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-maison-gold text-[#0F0A08] text-[9px] font-bold h-4 min-w-[16px] px-1 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      <div
        className={`fixed inset-0 bg-[#0F0C0A] z-[60] flex flex-col justify-center items-center transition-all duration-1000 cubic-bezier(0.77, 0, 0.175, 1) ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
          }`}
      >
        <button
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-8 right-8 md:top-12 md:right-12 text-maison-cream hover:text-maison-gold transition-colors"
        >
          <span className="text-[10px] uppercase tracking-ultra">Zatvori</span>
        </button>

        <ul id="mobile-menu" className="text-center space-y-8">
          {NAVIGATION_ITEMS.map((item, idx) => (
            <li key={item.label} className={`overflow-hidden transition-all duration-700 delay-${idx * 100} ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <Link
                to={getHref(item.href)}
                onClick={() => setIsMenuOpen(false)}
                className="font-serif text-4xl md:text-6xl text-maison-cream hover:text-maison-gold hover:italic transition-all duration-500 block py-2"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="absolute bottom-12 text-maison-stone text-[10px] uppercase tracking-widest">
          Banja Luka • Osn. 2026
        </div>
      </div>
    </>
  );
};
