import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            if (dotRef.current) {
                dotRef.current.style.transform = `translate(${clientX}px, ${clientY}px) translate(-50%, -50%)`;
            }
            if (ringRef.current) {
                // Subtle delay for the ring to create a "fluid" feel
                ringRef.current.animate({
                    transform: `translate(${clientX}px, ${clientY}px) translate(-50%, -50%)`
                }, { duration: 500, fill: "forwards" });
            }
        };

        const onMouseDown = () => {
            if (ringRef.current) {
                ringRef.current.style.transform += ' scale(0.8)';
                ringRef.current.style.backgroundColor = 'rgba(230, 198, 139, 0.2)'; // maison-gold with opacity
            }
        };

        const onMouseUp = () => {
            if (ringRef.current) {
                ringRef.current.style.transform = ringRef.current.style.transform.replace(' scale(0.8)', '');
                ringRef.current.style.backgroundColor = 'transparent';
            }
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
        };
    }, []);

    return (
        <>
            <div ref={dotRef} className="cursor-dot hidden md:block" />
            <div ref={ringRef} className="cursor-ring hidden md:block" />
        </>
    );
};

export default CustomCursor;
