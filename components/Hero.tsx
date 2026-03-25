import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { trackEvent } from '../lib/analytics';

export const Hero: React.FC = () => {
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
    <section className="relative h-screen min-h-[800px] w-full flex items-center justify-center overflow-hidden">

      {/* Background with Parallax */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.webp"
          alt="Maison Atmosphere"
          width="1280"
          height="975"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          sizes="100vw"
          className="w-full h-full object-cover opacity-60 will-change-transform scale-105"
          style={{ transform: `scale(${1.05 + scrollY * 0.0002}) translateY(${scrollY * 0.1}px)` }}
        />
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0A08]/40 via-[#0F0A08]/60 to-[#0F0A08]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0F0A08_90%)] opacity-70"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 h-full flex flex-col justify-center items-center">

        {/* Decorative Top Element */}
        <div className="mb-10 flex items-center gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="w-8 md:w-16 h-[1px] bg-maison-gold/60"></div>
          <span className="text-maison-gold text-[10px] tracking-[0.3em] uppercase font-medium">Banja Luka • 2026</span>
          <div className="w-8 md:w-16 h-[1px] bg-maison-gold/60"></div>
        </div>

        {/* Headline */}
        <h1 className="relative font-serif text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <span className="block text-4xl md:text-6xl lg:text-7xl font-light italic text-maison-cream mb-2 md:mb-4 tracking-tight">
            Zlatna
          </span>
          <span className="block text-6xl md:text-8xl lg:text-[11rem] leading-[0.85] font-medium tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-maison-gold via-[#FFF0D4] to-maison-gold drop-shadow-[0_10px_40px_rgba(230,198,139,0.2)]">
            RENESANSA
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="mt-10 md:mt-16 text-maison-cream/80 text-sm md:text-lg font-light tracking-wide max-w-2xl leading-relaxed text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          Ritual tihe elegancije i vrhunske nauke: doživite savršenu njegu prožetu botaničkim eliksirima.
        </p>

        {/* Buttons */}
        <div className="mt-12 md:mt-20 flex flex-col md:flex-row items-center gap-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>

          {/* Primary Creative Button - Square/Rectangular */}
          <Link
            to="/#collection"
            onClick={() => trackEvent('cta_click', { label: 'Otkrijte Ritual', location: 'hero' })}
            className="group relative px-10 py-5 transition-all duration-500"
          >
            {/* Rectangular Background */}
            <div className="absolute inset-0 border border-maison-gold/40 bg-maison-gold/5 backdrop-blur-sm group-hover:bg-maison-gold/10 group-hover:border-maison-gold transition-all duration-500 ease-out"></div>

            {/* Content */}
            <span className="relative z-10 text-[11px] uppercase tracking-[0.2em] text-maison-gold group-hover:text-white transition-colors">
              Otkrijte Ritual
            </span>
          </Link>

          {/* Secondary Link */}
          <Link
            to="/about"
            onClick={() => trackEvent('cta_click', { label: 'Naša Priča', location: 'hero' })}
            className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-maison-cream/60 hover:text-maison-gold transition-colors"
          >
            <span>Naša Priča</span>
            <span className="w-8 h-[1px] bg-maison-gold/30 group-hover:w-12 group-hover:bg-maison-gold transition-all duration-300"></span>
          </Link>
        </div>

      </div>

    </section>
  );
};
