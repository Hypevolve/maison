import React, { useEffect, useState, useRef } from 'react';

interface LegalBackgroundProps {
  title: string;
}

export const LegalBackground: React.FC<LegalBackgroundProps> = ({ title }) => {
  const [scrollY, setScrollY] = useState(0);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden h-[60vh] min-h-[500px]">
      <img
        src="/images/hero.webp"
        alt="Maison Atmosphere"
        className="w-full h-full object-cover opacity-60 will-change-transform scale-105"
        style={{ transform: `scale(${1.05 + scrollY * 0.0002}) translateY(${scrollY * 0.1}px)` }}
      />
      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0A08]/40 via-[#0F0A08]/60 to-[#0F0A08]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0F0A08_90%)] opacity-70"></div>
      
      {/* Centered Title */}
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light italic text-maison-cream tracking-tight text-center px-6">
          {title}
        </h1>
      </div>
    </div>
  );
};
