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
            if (location.hash) {
                // If there's a hash, let Lenis handle the scroll to the element
                // We use a small timeout to ensure the DOM element exists if we just navigated
                setTimeout(() => {
                    lenis.scrollTo(location.hash, { offset: 0, immediate: false });
                }, 0);
            } else {
                // Use Lenis scrollTo for proper integration with smooth scrolling
                lenis.scrollTo(0, { immediate: true });
            }
        } else {
            // Fallback for when Lenis isn't ready
            if (location.hash) {
                const element = document.getElementById(location.hash.slice(1));
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            }
        }
    }, [location.key, lenis, location.hash]); // location.hash added to dependency

    return null;
};

export default ScrollToTop;
