
import { useEffect } from 'react';

/**
 * A hook that adds the 'visible' class to elements with the 'reveal-on-scroll' class
 * when they enter the viewport.
 */
export const useScrollReveal = () => {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        // Add visible class to trigger CSS transitions
                        entry.target.classList.add('visible');
                        // Stop observing once revealed
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        const elements = document.querySelectorAll('.reveal-on-scroll');
        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []); // Run once on mount
};
