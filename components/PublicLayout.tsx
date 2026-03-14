import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { LenisProvider } from './LenisProvider';
import { ScrollToTop } from './ScrollToTop';
import { Chatbot } from './Chatbot';
import { CartDrawer } from './CartDrawer';
import { CookieConsent } from './CookieConsent';

// Atmospheric Background Component - "Liquid Gold" Theme
const AtmosphericBackground = () => (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Deep Espresso Base */}
        <div className="absolute inset-0 bg-[#0F0A08]"></div>

        {/* Warm Amber Flow - Top Left */}
        {/* Optimized: reduced blur and removed animation on mobile */}
        <div className="absolute top-[-20%] left-[-10%] w-[90vw] h-[90vw] bg-maison-amber/10 rounded-full blur-[60px] md:blur-[140px] md:animate-blob mix-blend-screen will-change-transform"></div>

        {/* Rich Gold Flow - Bottom Right */}
        <div className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] bg-maison-gold/5 rounded-full blur-[40px] md:blur-[120px] md:animate-blob mix-blend-screen will-change-transform" style={{ animationDelay: '5s' }}></div>

        {/* Central Highlight */}
        <div className="absolute top-[30%] left-[20%] w-[60vw] h-[60vw] bg-[#6B4226]/20 rounded-full blur-[40px] md:blur-[100px] md:animate-blob mix-blend-screen will-change-transform" style={{ animationDelay: '2s' }}></div>

        {/* Warm Vignette Overlay */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0F0A08]/40 to-[#0F0A08] opacity-90"></div>
    </div>
);



// Intersection Observer Hook for Scroll Reveals
const useScrollObserver = () => {
    const location = useLocation();

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

        // Small timeout to ensure DOM is ready after route change
        const timeoutId = setTimeout(() => {
            document.querySelectorAll('.reveal-section').forEach(el => observer.observe(el));
        }, 100);

        return () => {
            observer.disconnect();
            clearTimeout(timeoutId);
        };
    }, [location.pathname]); // Re-run on route change
};

export const PublicLayout = () => {
    useScrollObserver();

    return (
        <LenisProvider>
            <ScrollToTop />
            <Chatbot />
            <CartDrawer />
            <CookieConsent />
            <div className="relative min-h-screen text-maison-cream">
                <AtmosphericBackground />

                <div className="relative z-10">
                    <Navbar />
                    <main>
                        <Outlet />
                    </main>
                    <Footer />
                </div>
            </div>
        </LenisProvider>
    );
};
