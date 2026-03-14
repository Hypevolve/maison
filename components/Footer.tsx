import React from 'react';
import { ArrowRight, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
   const socialLinks = [
      { name: 'Instagram', href: 'https://www.instagram.com/maison_de_ms', icon: Instagram },
      { name: 'Facebook', href: 'https://www.facebook.com/people/Maison-de-MS/61579688871560/', icon: Facebook },
   ];

   return (
      <footer id="footer" className="relative pt-16 pb-12 border-t border-maison-gold/5 overflow-hidden bg-maison-dark">

         <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-24 mb-24 md:mb-40">

               {/* Brand Statement */}
               <div className="lg:col-span-4 flex flex-col items-start">
                  <span className="font-serif text-3xl text-maison-gold mb-8 block tracking-widest relative">
                     MAISON <span className="text-sm italic text-maison-cream/80">de</span> MS
                     <span className="absolute -bottom-4 left-0 w-12 h-[1px] bg-maison-gold/50"></span>
                  </span>
                  <p className="text-sm font-normal leading-relaxed text-maison-cream/70 max-w-xs mb-10 antialiased">
                     Redefinišemo luksuznu lepotu, spajajući avangardnu nauku sa najfinijim darovima prirode.
                     Svaki naš proizvod je oda umetnosti življenja, kreiran da inspiriše.
                     Koncipirano u srcu Banja Luke, stvoreno za istančane poznavaoce širom sveta.
                  </p>
                  <div className="flex gap-4">
                     {socialLinks.map(social => (
                        <a 
                           key={social.name} 
                           href={social.href} 
                           target="_blank" 
                           rel="noopener noreferrer"
                           aria-label={`Posjetite naš ${social.name} profil`} 
                           className="w-12 h-12 rounded-full border border-maison-gold/30 flex items-center justify-center text-maison-cream/80 hover:text-maison-dark hover:bg-maison-gold hover:border-maison-gold hover:shadow-[0_0_20px_rgba(230,198,139,0.3)] transition-all duration-300 group"
                        >
                           <social.icon size={18} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
                        </a>
                     ))}
                  </div>
               </div>

               {/* Links Column 1 */}
               <div className="lg:col-span-2">
                  <h4 className="text-maison-gold text-xs uppercase tracking-ultra mb-8 font-semibold">Butik</h4>
                  <ul className="space-y-4 text-sm font-normal text-maison-cream/70">
                     <li><Link to="/#collection" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Njega Kože</Link></li>
                     <li><Link to="/#collection" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Njega Kose</Link></li>
                     <li><Link to="/#collection" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Poklon Setovi</Link></li>
                     <li><Link to="/contact" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Naručite</Link></li>
                  </ul>
               </div>

               {/* Links Column 2 */}
               <div className="lg:col-span-2">
                  <h4 className="text-maison-gold text-xs uppercase tracking-ultra mb-8 font-semibold">Maison</h4>
                  <ul className="space-y-4 text-sm font-light text-maison-cream/70">
                     <li><Link to="/about" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Naše Naslijeđe</Link></li>
                     <li><Link to="/contact" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Kontakt</Link></li>
                     <li><Link to="/journal" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Journal</Link></li>
                     <li><a href="mailto:marketing@maisondems.com" className="hover:text-maison-gold hover:pl-2 transition-all duration-300 block py-1">Za Medije</a></li>
                  </ul>
               </div>

               {/* Newsletter */}
               <div className="lg:col-span-4">
                  <h4 className="text-maison-gold text-xs uppercase tracking-ultra mb-8 font-semibold">Le Cercle Privé</h4>
                  <p className="text-sm text-maison-cream/70 mb-8 font-normal leading-relaxed">Postanite deo Le Cercle Privé. Očekuju vas ekskluzivne premijere, personalizovane konsultacije i pristup našim najčuvanijim kreacijama. Vaša pozivnica u svet istinskog luksuza.</p>
                  <div className="relative group max-w-md">
                     <label htmlFor="newsletter-email" className="sr-only">Email adresa za newsletter</label>
                     <input
                        id="newsletter-email"
                        type="email"
                        placeholder="Vaša Email Adresa"
                        className="w-full bg-white/5 border-b border-maison-gold/30 hover:border-maison-gold/60 focus:border-maison-gold py-4 px-4 pr-14 text-sm text-maison-cream outline-none transition-all placeholder-maison-cream/40 focus:bg-white/10"
                     />
                     <button aria-label="Pretplatite se na newsletter" className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-maison-gold/70 hover:text-maison-gold hover:scale-110 transition-all cursor-pointer">
                        <ArrowRight size={20} strokeWidth={1.5} />
                     </button>
                  </div>
               </div>

            </div>

            {/* Massive Logo */}
            <div className="w-full flex justify-center border-t border-maison-gold/10 pt-16 md:pt-24 relative overflow-hidden">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[200px] bg-maison-gold/5 blur-[100px] rounded-full pointer-events-none"></div>
               <p aria-hidden="true" className="font-serif text-[18vw] leading-none text-transparent bg-clip-text bg-gradient-to-b from-maison-gold/20 to-transparent select-none pointer-events-none tracking-tight opacity-50 mix-blend-overlay">
                  MAISON
               </p>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center mt-12 text-[10px] uppercase tracking-ultra text-maison-cream/50 gap-6 text-center md:text-left">
               <span>© 2026 Maison de MS. Banja Luka. Sva Prava Zadržana.</span>
               <div className="flex gap-8">
                  <Link to="/privacy-policy" className="hover:text-maison-gold transition-colors py-2">Politika Privatnosti</Link>
                  <Link to="/terms-of-service" className="hover:text-maison-gold transition-colors py-2">Uslovi Prodaje</Link>
                  <Link to="/cookie-policy" className="hover:text-maison-gold transition-colors py-2">Kolačići</Link>
               </div>
            </div>

         </div>
      </footer>
   );
};
