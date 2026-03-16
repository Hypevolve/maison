
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AboutHero } from '../components/about/AboutHero';
import { FounderScroll } from '../components/about/FounderScroll';
import { ManifestoGrid } from '../components/about/ManifestoGrid';
import { Seo } from '../components/Seo';

export const About: React.FC = () => {
    return (
        <div className="bg-[#0F0A08] text-maison-cream overflow-x-hidden selection:bg-maison-gold selection:text-maison-dark">
            <Seo
                title="Naša priča | Maison de MS"
                description="Upoznajte filozofiju Maison de MS — luksuznu njegu kože koja spaja nauku, ritual i eleganciju."
                path="/about"
            />
            <AboutHero />
            <FounderScroll />
            <ManifestoGrid />
            <SectionDivider />
        </div>
    );
};

const SectionDivider = () => (
    <div className="h-[40vh] bg-[#0F0A08] flex items-center justify-center relative z-20 border-t border-white/5">
        <Link to="/#collection" className="group flex flex-col items-center gap-6">
            <p className="text-maison-cream/25 text-[10px] uppercase tracking-[0.3em]">Otkrijte našu kolekciju</p>
            <div className="w-[1px] h-16 bg-maison-gold/30 group-hover:h-24 transition-all duration-500"></div>
            <span className="font-serif text-3xl md:text-5xl text-maison-cream group-hover:text-maison-gold transition-colors italic">
                Istražite Kolekciju
            </span>
            <ArrowRight size={20} className="text-maison-gold/40 group-hover:text-maison-gold group-hover:translate-x-1 transition-all duration-300" />
        </Link>
    </div>
);
