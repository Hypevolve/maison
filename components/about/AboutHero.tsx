
import React, { useEffect, useState } from 'react';

const HERO_IMAGE = "/images/hero.webp";

export const AboutHero: React.FC = () => {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="relative h-[120vh] min-h-[900px] w-full bg-[#0F0A08] overflow-hidden flex items-start justify-center pt-[20vh]">

            {/* --- BACKGROUND ATMOSPHERE (Matched to Home/Hero.tsx) --- */}
            {/* We use the same gradients and opacities as the Home Hero to ensure consistency */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Standard Home Gradients */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0F0A08]/40 via-[#0F0A08]/60 to-[#0F0A08]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0F0A08_90%)] opacity-70"></div>
            </div>

            {/* --- FLOATING PARALLAX IMAGE (Back Layer) --- */}
            {/* Positioned to interact with the text */}
            <div
                className="absolute top-[15%] right-[10%] w-[35vw] h-[60vh] mix-blend-screen z-10 hover:grayscale-0 transition-all duration-[2s]"
                style={{ transform: `translateY(${scrollY * -0.2}px)` }}
            >
                <img
                    src={HERO_IMAGE}
                    alt="Atmosphere"
                    // Matching Home opacity-60
                    className="w-full h-full object-cover rounded-sm opacity-60 animate-fade-in-up"
                    style={{ animationDelay: '0.5s' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0A08] via-transparent to-transparent"></div>
            </div>


            {/* --- MAIN TYPOGRAPHY (Front Layer) --- */}
            <div className="relative z-20 w-full max-w-[1600px] px-6 md:px-12 flex flex-col items-center text-center">

                {/* Top Label */}
                <div className="mb-8 overflow-hidden">
                    <div className="flex items-center gap-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <span className="w-16 h-[1px] bg-maison-gold/40"></span>
                        <span className="text-maison-gold text-xs tracking-[0.4em] uppercase font-medium">Est. 2026</span>
                        <span className="w-16 h-[1px] bg-maison-gold/40"></span>
                    </div>
                </div>

                {/* Massive Headline */}
                <h1 className="relative font-serif text-[12vw] leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-maison-gold via-[#FFF0D4] to-maison-gold drop-shadow-[0_10px_40px_rgba(230,198,139,0.2)] opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <span className="block italic font-light text-[0.4em] mb-4 tracking-normal text-maison-cream/60">Bez</span>
                    KOMPROMISA
                </h1>

                {/* Overlapping Description Card */}
                <div
                    className="mt-20 max-w-lg bg-[#15100E]/80 backdrop-blur-md border border-white/5 p-8 md:p-12 text-left relative opacity-0 animate-fade-in-up"
                    style={{ animationDelay: '0.8s', transform: `translateY(${scrollY * 0.1}px)` }}
                >
                    <div className="absolute -top-3 left-8 w-1 h-6 bg-maison-gold"></div>
                    <p className="font-serif text-2xl md:text-3xl text-maison-cream/90 italic leading-snug mb-6">
                        "Luksuz nije ono što posjedujete, već ono što osjećate."
                    </p>
                    <p className="text-maison-cream/60 font-sans text-sm tracking-wide leading-relaxed">
                        Maison de MS je više od kozmetičkog brenda. To je putovanje u svijet gdje se susreću nauka, priroda i umjetnost življenja.
                    </p>
                </div>

            </div>

        </section>
    );
};
