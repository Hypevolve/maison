import React from 'react';
import { ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
   return (
      <footer id="footer" className="relative pt-32 pb-12 border-t border-maison-gold/5 overflow-hidden bg-[#0F0A08]">

         <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-24 mb-24 md:mb-40">

               {/* Brand Statement */}
               <div className="lg:col-span-4 flex flex-col items-start">
                  <span className="font-serif text-3xl text-maison-gold mb-8 block tracking-widest">
                     MAISON <span className="text-sm italic text-maison-cream/60">de</span> MS
                  </span>
                  <p className="text-sm font-light leading-relaxed text-maison-cream/50 max-w-xs mb-10">
                     Redefinišemo luksuznu lepotu, spajajući avangardnu nauku sa najfinijim darovima prirode.
                     Svaki naš proizvod je oda umetnosti življenja, kreiran da inspiriše.
                     Koncipirano u srcu Banja Luke, stvoreno za istančane poznavaoce širom sveta.
                  </p>
                  <div className="flex gap-4">
                     {['Instagram', 'WeChat', 'LinkedIn'].map(social => (
                        <a key={social} href="#" aria-label={`Posjetite naš ${social} profil`} className="w-12 h-12 rounded-full border border-maison-gold/20 flex items-center justify-center text-maison-cream/70 hover:text-[#0F0A08] hover:bg-maison-gold hover:border-maison-gold transition-all duration-300 text-xs">
                           {social[0]}
                        </a>
                     ))}
                  </div>
               </div>

               {/* Links Column 1 */}
               <div className="lg:col-span-2">
                  <h4 className="text-maison-gold text-[10px] uppercase tracking-ultra mb-8 font-medium">Butik</h4>
                  <ul className="space-y-4 text-xs font-light text-maison-cream/60">
                     <li><a href="#" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Njega Kože</a></li>
                     <li><a href="#" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Visoka Parfimerija</a></li>
                     <li><a href="#" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Poklon Setovi</a></li>
                     <li><a href="#" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Putna Pakovanja</a></li>
                  </ul>
               </div>

               {/* Links Column 2 */}
               <div className="lg:col-span-2">
                  <h4 className="text-maison-gold text-[10px] uppercase tracking-ultra mb-8 font-medium">Maison</h4>
                  <ul className="space-y-4 text-xs font-light text-maison-cream/60">
                     <li><a href="#" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Naše Naslijeđe</a></li>
                     <li><a href="#" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Laboratorija</a></li>
                     <li><a href="#" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Održivost</a></li>
                     <li><a href="#" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Press Room</a></li>
                  </ul>
               </div>

               {/* Newsletter */}
               <div className="lg:col-span-4">
                  <h4 className="text-maison-gold text-[10px] uppercase tracking-ultra mb-8 font-medium">Le Cercle Privé</h4>
                  <p className="text-xs text-maison-cream/60 mb-8 font-light leading-relaxed">Postanite deo Le Cercle Privé. Očekuju vas ekskluzivne premijere, personalizovane konsultacije i pristup našim najčuvanijim kreacijama. Vaša pozivnica u svet istinskog luksuza.</p>
                  <div className="relative group max-w-md">
                     <label htmlFor="newsletter-email" className="sr-only">Email adresa za newsletter</label>
                     <input
                        id="newsletter-email"
                        type="email"
                        placeholder="Email Adresa"
                        className="w-full bg-transparent border-b border-maison-gold/20 py-4 pr-14 text-sm text-maison-cream outline-none focus:border-maison-gold transition-colors placeholder-maison-cream/40 pl-0"
                     />
                     <button aria-label="Pretplatite se na newsletter" className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-maison-gold/70 hover:text-maison-gold transition-colors">
                        <ArrowRight size={20} strokeWidth={1} />
                     </button>
                  </div>
               </div>

            </div>

            {/* Massive Logo */}
            <div className="w-full flex justify-center border-t border-maison-gold/5 pt-16 md:pt-24 opacity-30">
               <h1 className="font-serif text-[18vw] leading-none text-transparent bg-clip-text bg-gradient-to-b from-maison-gold/10 to-transparent select-none pointer-events-none tracking-tight">
                  MAISON
               </h1>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center mt-12 text-[10px] uppercase tracking-ultra text-maison-cream/50 gap-6 text-center md:text-left">
               <span>© 2026 Maison de MS. Banja Luka. Sva Prava Zadržana.</span>
               <div className="flex gap-8">
                  <a href="#" className="hover:text-maison-gold transition-colors py-2">Politika Privatnosti</a>
                  <a href="#" className="hover:text-maison-gold transition-colors py-2">Uslovi Prodaje</a>
                  <a href="#" className="hover:text-maison-gold transition-colors py-2">Pristupačnost</a>
               </div>
            </div>

         </div>
      </footer>
   );
};

export default Footer;