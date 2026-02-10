
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const manifestoItems = [
    {
        id: "01",
        subtitle: "Vizija",
        title: "Dostupan Luksuz",
        description: "Vjerujemo da luksuz nije privilegija, već osjećaj. Da elegancija može biti svakodnevna. Da njega može biti ritual, a ne rutina. Naša misija je demokratizacija vrhunske njege.",
        footerLabel: "Koncept",
        footerValue: "Everyday Haute Couture",
        colSpan: "lg:col-span-2",
        image: "https://i.postimg.cc/8P0TyqGC/01.jpg" // Placeholder
    },
    {
        id: "02",
        subtitle: "Inovacija",
        title: "Spoj Prirode i Nauke",
        description: "Ne biramo između tradicije i tehnologije. Spajamo drevnu mudrost alpskih biljaka sa najsavremenijim metodama ekstrakcije zlata. Rezultat je alkemija koja djeluje.",
        footerLabel: "Tehnologija",
        footerValue: "Bio-Active Gold",
        colSpan: "lg:col-span-1",
        image: "https://i.postimg.cc/TY4TkZxh/02.jpg" // Placeholder
    },
    {
        id: "03",
        subtitle: "Identitet",
        title: "Simbol Snage",
        description: "Inicijali MŠ i kruna u našem logotipu nisu samo ukras. Oni su simbol snage, otpora i pobjede nad preprekama. Svaka žena zaslužuje da nosi svoju krunu.",
        footerLabel: "Simbolika",
        footerValue: "Royal Resilience",
        colSpan: "lg:col-span-3",
        image: "https://i.postimg.cc/15jyWLSX/03.jpg" // Placeholder
    }
];

export const ManifestoGrid: React.FC = () => {
    useScrollReveal();

    return (
        <section className="bg-[#0F0A08] py-24 md:py-32 px-6 md:px-12 lg:px-24">
            <div className="max-w-[1600px] mx-auto">

                {/* Section Header */}
                <div className="mb-20 md:mb-32 text-center reveal-on-scroll reveal-section">
                    <span className="text-maison-gold text-[10px] tracking-ultra uppercase mb-6 flex items-center justify-center gap-4">
                        <span className="w-12 h-[1px] bg-maison-gold/40"></span>
                        Manifest
                        <span className="w-12 h-[1px] bg-maison-gold/40"></span>
                    </span>
                    <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-maison-cream font-light">
                        Naše Vrijednosti
                    </h2>
                </div>

                {/* Bento Grid layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                    {manifestoItems.map((item) => (
                        <div
                            key={item.id}
                            className={`group relative overflow-hidden bg-[#15100E] border border-maison-gold/10 min-h-[500px] md:min-h-[600px] flex flex-col justify-end p-8 md:p-12 transition-colors hover:border-maison-gold/30 reveal-on-scroll reveal-section ${item.colSpan}`}
                        >

                            {/* Background Image with Overlay */}
                            <div className="absolute inset-0 z-0">
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0A08] via-[#0F0A08]/80 to-transparent z-10"></div>
                                <div className="absolute inset-0 bg-[#0F0A08]/40 z-10 transition-opacity duration-700 group-hover:opacity-0"></div>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                                />
                            </div>

                            {/* Content */}
                            <div className="relative z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <span className="text-maison-gold text-[10px] uppercase tracking-ultra mb-4 block">
                                    {item.subtitle}
                                </span>
                                <h3 className="font-serif text-3xl md:text-4xl text-maison-cream mb-6">
                                    {item.title}
                                </h3>
                                <p className="text-maison-cream/70 font-light leading-relaxed mb-8 max-w-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                    {item.description}
                                </p>

                                <div className="flex items-center justify-between border-t border-white/10 pt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                    <div className="flex flex-col">
                                        <span className="text-maison-stone text-[9px] uppercase tracking-wide">{item.footerLabel}</span>
                                        <span className="text-maison-cream text-xs uppercase tracking-widest mt-1">{item.footerValue}</span>
                                    </div>
                                    <div className="w-10 h-10 rounded-full border border-maison-gold/30 flex items-center justify-center text-maison-gold">
                                        <ArrowRight size={16} />
                                    </div>
                                </div>
                            </div>

                            {/* Large Background Number */}
                            <div className="absolute top-6 right-6 z-10 opacity-10 font-serif text-8xl text-maison-gold group-hover:opacity-20 transition-opacity duration-500">
                                {item.id}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};
