import React, { useEffect, useRef } from 'react';
import '@fontsource/cormorant-garamond/300.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/cormorant-garamond/300-italic.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/montserrat/200.css';
import '@fontsource/montserrat/300.css';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import Navbar from './components/Navbar';
import SmoothScroll from './components/SmoothScroll';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import BrandStory from './components/BrandStory';
import Ingredients from './components/Ingredients';
import Footer from './components/Footer';

// Atmospheric Background Component - "Liquid Gold" Theme
const AtmosphericBackground = () => (
  <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
    {/* Deep Espresso Base */}
    <div className="absolute inset-0 bg-[#0F0A08]"></div>

    {/* Warm Amber Flow - Top Left */}
    <div className="absolute top-[-20%] left-[-10%] w-[90vw] h-[90vw] bg-maison-amber/10 rounded-full blur-[140px] animate-blob mix-blend-screen"></div>

    {/* Rich Gold Flow - Bottom Right */}
    <div className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] bg-maison-gold/5 rounded-full blur-[120px] animate-blob mix-blend-screen" style={{ animationDelay: '5s' }}></div>

    {/* Central Highlight */}
    <div className="absolute top-[30%] left-[20%] w-[60vw] h-[60vw] bg-[#6B4226]/20 rounded-full blur-[100px] animate-blob mix-blend-screen" style={{ animationDelay: '2s' }}></div>

    {/* Warm Vignette Overlay */}
    <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0F0A08]/40 to-[#0F0A08] opacity-90"></div>
  </div>
);

// Custom Cursor Hook & Component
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
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />
    </>
  );
};

// Intersection Observer Hook for Scroll Reveals
const useScrollObserver = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

    document.querySelectorAll('.reveal-section').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);
};

function App() {
  useScrollObserver();

  return (
    <div className="relative min-h-screen text-maison-cream">
      <SmoothScroll />
      <CustomCursor />
      <AtmosphericBackground />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <ProductShowcase />
          <BrandStory />
          <Ingredients />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;