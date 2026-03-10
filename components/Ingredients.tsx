import React from 'react';
import { ArrowRight } from 'lucide-react';

const ingredients = [
  {
    id: "01",
    name: "Rosa Damascena",
    scientific: "Rosa Damascena Hydrosol",
    desc: "U srcu naše formule leži ružina voda — destilat hiljada latica damask ruže, sakupljenih u zoru dok je rosa još na cvetovima. Ovaj dragoceni hidrolat, star koliko i sama tradicija parfimera, pruža koži trenutni osećaj svežine i suptilne mekoće. Njen nežni zagrljaj smiruje, osvežava i priprema kožu da primi svaki sledeći sloj nege sa zahvalnošću.",
    origin: "Dolina Ruža",
    image: "https://i.postimg.cc/8P0TyqGC/01.jpg"
  },
  {
    id: "02",
    name: "Peptidna Tehnologija",
    scientific: "Palmitoyl Tripeptide-5 · Acetyl Hexapeptide-8 · Sodium Hyaluronate",
    desc: "Gde se nauka susreće sa elegancijom, rađa se nova generacija nege. Peptidi u našoj kremama deluju poput nevidljivih arhitekata — grade, učvršćuju i zaglađuju kožu iznutra. Hijaluronska kiselina privlači i zadržava vlagu duboko u tkivu, dok Pullulan stvara lagan, nevidljiv film koji štiti od urbanog stresa i zagađenja. Rezultat je koža koja ne samo da izgleda mlađe, već se i oseća otpornijom, snažnijom, spremnijom za svaki dan.",
    origin: "Savremena Biotehnologija",
    image: "https://i.postimg.cc/TY4TkZxh/02.jpg"
  },
  {
    id: "03",
    name: "Dragocena Ulja",
    scientific: "Argania Spinosa · Macadamia Integrifolia · Simmondsia Chinensis",
    desc: "Tri ulja, tri kontinenta, jedna filozofija — negovati bez ostatka. Arganovo ulje, zlato marokanskih šuma, duboko hrani svaku nit kose i daruje joj otpornost. Makadamija ulje, blago australijskih plantaža, zaglađuje teksturu i daje svilenkast dodir. Jojoba ulje, pustinjski eliksir, savršeno imitira prirodni sebum kože i kose, čineći ih mekanim, sjajnim i savršeno uravnoteženim. Zajedno, ova tri ulja pretvaraju svakodnevnu negu u ritual čistog luksuza.",
    origin: "Tri Kontinenta",
    image: "https://i.postimg.cc/15jyWLSX/03.jpg"
  }
];

interface AlternatingItem {
  id: string;
  subtitle: string;
  title: string;
  description: string;
  footerLabel: string;
  footerValue: string;
  image: string;
}

interface AlternatingSectionProps {
  title: string;
  subtitle: string;
  items: AlternatingItem[];
}

export const AlternatingSection: React.FC<AlternatingSectionProps> = ({ title, subtitle, items }) => {
  return (
    <section className="relative pt-32 pb-12 md:pt-48 md:pb-20 bg-maison-dark overflow-hidden">

      {/* Background Atmosphere */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-maison-gold/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-maison-amber/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen opacity-10"></div>

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-32 md:mb-48 reveal-section">
          <span className="text-maison-gold text-[10px] tracking-ultra uppercase mb-8 inline-block flex items-center justify-center gap-4">
            <span className="w-8 h-[1px] bg-maison-gold/40"></span>
            {subtitle}
            <span className="w-8 h-[1px] bg-maison-gold/40"></span>
          </span>
          <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-maison-cream font-light">
            {title}
          </h2>
        </div>

        {/* Editorial Layout */}
        <div className="flex flex-col gap-32 md:gap-48">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className={`relative flex flex-col lg:flex-row items-center w-full reveal-section ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
            >

              {/* Image Area - Cinematic & Large */}
              <div className="w-full lg:w-[60%] relative group">
                <div className="aspect-[4/5] md:aspect-[16/9] lg:aspect-[4/3] overflow-hidden relative border border-white/5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-[2s] ease-in-out group-hover:scale-105 saturate-[0.6] group-hover:saturate-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maison-dark via-transparent to-transparent opacity-50"></div>
                </div>

                {/* Decorative Border Line */}
                <div className={`absolute top-8 bottom-8 w-[1px] bg-maison-gold/20 hidden lg:block ${idx % 2 === 1 ? '-left-12' : '-right-12'
                  }`}></div>
              </div>

              {/* Content Area - Overlapping Glass Card */}
              <div className={`w-full lg:w-[50%] relative z-10 mt-[-4rem] lg:mt-0 ${idx % 2 === 1 ? 'lg:-mr-24 lg:pl-0' : 'lg:-ml-24 lg:pr-0'
                }`}>
                <div className="bg-maison-surface/95 backdrop-blur-xl border border-maison-gold/10 p-8 md:p-16 lg:p-20 shadow-[0_30px_60px_rgba(0,0,0,0.5)] relative overflow-hidden group/card hover:border-maison-gold/30 transition-colors duration-500">

                  {/* Background Number */}
                  <span className="absolute -top-10 right-0 text-[10rem] md:text-[12rem] leading-none font-serif text-maison-cream/5 select-none pointer-events-none group-hover/card:text-maison-gold/5 transition-colors duration-700">
                    {item.id}
                  </span>

                  {/* Content */}
                  <div className="relative z-10">
                    <span className="text-maison-gold text-[9px] uppercase tracking-ultra mb-6 block font-sans">
                      {item.subtitle}
                    </span>

                    <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-maison-cream mb-8 italic">
                      {item.title}
                    </h3>

                    <p className="text-maison-cream/70 font-light text-sm md:text-base leading-relaxed mb-10 text-justify">
                      {item.description}
                    </p>

                    <div className="pt-8 border-t border-maison-gold/10 flex justify-between items-center">
                      <span className="text-[10px] uppercase tracking-widest text-maison-stone">
                        {item.footerLabel}: <span className="text-maison-cream">{item.footerValue}</span>
                      </span>
                      <button className="w-10 h-10 rounded-full border border-maison-gold/20 flex items-center justify-center text-maison-gold hover:bg-maison-gold hover:text-[#0F0A08] transition-all duration-500">
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Footer Line */}
        <div className="mt-32 w-full flex flex-col items-center relative z-20">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-maison-gold/20 to-transparent relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rotate-45 border border-maison-gold/30 bg-[#0F0A08]"></div>
          </div>
        </div>

        {/* Cinematic Bottom Fade */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-maison-gold/5 blur-[80px] rounded-full pointer-events-none mix-blend-screen opacity-30 z-0"></div>
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-maison-dark via-maison-dark/80 to-transparent pointer-events-none z-10"></div>

      </div>
    </section>
  );
};

export const Ingredients: React.FC = () => {
  const items = ingredients.map(ing => ({
    id: ing.id,
    subtitle: ing.scientific,
    title: ing.name,
    description: ing.desc,
    footerLabel: "Poreklo",
    footerValue: ing.origin,
    image: ing.image
  }));

  return (
    <div id="ingredients">
      <AlternatingSection
        title="Aktivni Elementi"
        subtitle="Alkemija"
        items={items}
      />
    </div>
  );
};
