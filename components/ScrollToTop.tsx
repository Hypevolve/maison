import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from './LenisProvider';

/**
 * ScrollToTop - Scrolls to top on every route change.
 * 
 * Uses Lenis's scrollTo method when available (for smooth scroll sites),
 * falls back to native scrollTo otherwise.
 * Uses location.key which changes on EVERY navigation (even same path).
 */
const ScrollToTop = () => {
    const location = useLocation();
    const { lenis } = useLenis();

    useLayoutEffect(() => {
        if (lenis) {
            // Use Lenis scrollTo for proper integration with smooth scrolling
            lenis.scrollTo(0, { immediate: true });
        } else {
            // Fallback for when Lenis isn't ready yet
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
    }, [location.key, lenis]); // key changes on EVERY navigation

    return null;
};

export default ScrollToTop;
