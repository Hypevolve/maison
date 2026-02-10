
import React from 'react';
import { Link } from 'react-router-dom';
import { AboutHero } from '../components/about/AboutHero';
import { FounderScroll } from '../components/about/FounderScroll';
import { ManifestoGrid } from '../components/about/ManifestoGrid';

export const About: React.FC = () => {
    return (
        <div className="bg-[#0F0A08] text-maison-cream overflow-x-hidden selection:bg-maison-gold selection:text-maison-dark">
            <AboutHero />
            <FounderScroll />
            <ManifestoGrid />
            <SectionDivider />
        </div>
    );
};

// Simple Divider Component for visual pacing
const SectionDivider = () => (
    <div className="h-[40vh] bg-[#0F0A08] flex items-center justify-center relative z-20 border-t border-white/5">
        <Link to="/" className="group flex flex-col items-center gap-6">
            <div className="w-[1px] h-24 bg-maison-gold/30 group-hover:h-32 transition-all duration-500"></div>
            <span className="font-serif text-3xl md:text-5xl text-maison-cream group-hover:text-maison-gold transition-colors italic">
                Istražite Kolekciju
            </span>
        </Link>
    </div>
);
