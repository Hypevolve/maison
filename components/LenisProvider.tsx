import React, { createContext, useContext, useEffect, useRef, ReactNode, useState } from 'react';
import Lenis from 'lenis';

interface LenisContextValue {
    lenis: Lenis | null;
}

const LenisContext = createContext<LenisContextValue>({ lenis: null });

export const useLenis = () => useContext(LenisContext);

interface LenisProviderProps {
    children: ReactNode;
}

export const LenisProvider: React.FC<LenisProviderProps> = ({ children }) => {
    const [lenis, setLenis] = useState<Lenis | null>(null);
    const rafRef = useRef<number | null>(null);

    useEffect(() => {
        // Skip Lenis on touch/mobile devices — native scrolling is smoother
        const isTouchDevice = window.matchMedia('(pointer: coarse)').matches
            || 'ontouchstart' in window;

        if (isTouchDevice) {
            return; // Use native scrolling on mobile
        }

        const lenisInstance = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
        });

        setLenis(lenisInstance);

        function raf(time: number) {
            lenisInstance.raf(time);
            rafRef.current = requestAnimationFrame(raf);
        }

        rafRef.current = requestAnimationFrame(raf);

        // Pause Lenis when tab is hidden to save battery/CPU
        const handleVisibilityChange = () => {
            if (document.hidden) {
                lenisInstance.stop();
            } else {
                lenisInstance.start();
            }
        };
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
            }
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            lenisInstance.destroy();
        };
    }, []);

    return (
        <LenisContext.Provider value={{ lenis }}>
            {children}
        </LenisContext.Provider>
    );
};
