import React from 'react';
import { PRODUCTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const ProductShowcase: React.FC = () => {
   return (
      <section id="collection" className="relative py-32 md:py-48 overflow-hidden bg-[#0F0A08]">

         {/* Decorative vertical line */}
         <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-maison-gold/10 to-transparent hidden lg:block"></div>

         <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">

            {/* Section Title */}
            <div className="text-center mb-32 md:mb-56 reveal-section">
               <span className="text-maison-gold text-[10px] tracking-ultra uppercase mb-8 inline-block border border-maison-gold/20 px-8 py-3 rounded-full bg-[#1C120F]/30 backdrop-blur-sm">
                  Tom I • Esencijali
               </span>
               <h2 className="font-serif text-5xl md:text-7xl lg:text-9xl text-maison-cream drop-shadow-xl tracking-tight">Kolekcija</h2>
            </div>

            {/* Product Layout */}
            <div className="flex flex-col gap-40 lg:gap-64">
               {PRODUCTS.map((product, index) => (
                  <article key={product.id} className="group relative w-full">

                     {/* Mobile: Flex Column | Desktop: CSS Grid */}
                     <div className={`flex flex-col lg:grid lg:grid-cols-12 items-center relative w-full`}>

                        {/* Image Container */}
                        <div className={`w-full relative z-10 reveal-section delay-100 mb-12 lg:mb-0 ${index % 2 === 0
                           ? 'lg:col-span-8 lg:col-start-1 lg:row-start-1'
                           : 'lg:col-span-8 lg:col-start-5 lg:row-start-1'
                           }`}>
                           <div className="relative aspect-[3/4] md:aspect-[16/10] overflow-hidden shadow-2xl w-full border border-white/5">
                              <img
                                 src={product.image}
                                 alt={product.name}
                                 width="854"
                                 height="480"
                                 loading="lazy"
                                 className="w-full h-full object-cover transition-all duration-[2s] ease-in-out group-hover:scale-110 group-hover:grayscale-0 grayscale-[20%]"
                              />
                              {/* Cinematic Overlay */}
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0A08] via-transparent to-transparent opacity-80"></div>
                           </div>
                        </div>

                        {/* Content Card - Floating Glass */}
                        <div className={`w-full relative z-20 reveal-section delay-200 ${index % 2 === 0
                           ? 'lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-32 lg:-ml-16'
                           : 'lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:mt-32 lg:-mr-16'
                           }`}>
                           <div className="backdrop-blur-2xl bg-[#15100E]/90 border border-maison-gold/10 p-8 md:p-12 lg:p-16 relative shadow-[0_20px_60px_rgba(0,0,0,0.6)]">

                              {/* Decorative Corners */}
                              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-maison-gold/40"></div>
                              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-maison-gold/40"></div>

                              <div className="flex flex-col items-start">
                                 <span className="text-maison-gold text-[9px] uppercase tracking-ultra mb-6 flex items-center gap-4">
                                    <span className="w-12 h-[1px] bg-maison-gold/40"></span>
                                    {product.category}
                                 </span>

                                 <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-maison-cream mb-6 leading-[1] tracking-tight">
                                    {product.name.split('—')[0]}
                                    <span className="block text-xl md:text-2xl text-maison-gold/70 italic mt-3 font-light tracking-wide font-serif">
                                       {product.name.split('—')[1]}
                                    </span>
                                 </h3>

                                 <p className="text-maison-cream/70 font-light text-sm md:text-base leading-relaxed mb-10 max-w-lg">
                                    {product.description}
                                 </p>

                                 <div className="flex flex-wrap gap-x-8 gap-y-4 mb-10 border-t border-maison-gold/10 pt-8 w-full">
                                    {product.features.map(feature => (
                                       <span key={feature} className="text-[10px] uppercase tracking-widest text-maison-cream/50 flex items-center gap-2">
                                          <div className="w-1 h-1 rounded-full bg-maison-gold/60"></div>
                                          {feature}
                                       </span>
                                    ))}
                                 </div>

                                 <div className="flex items-center justify-between w-full pt-2">
                                    <span className="font-serif text-3xl text-maison-gold italic">{product.price} BAM</span>
                                    <button aria-label={`Naručite ${product.name}`} className="group/btn relative overflow-hidden px-8 py-4 border border-maison-gold/20 hover:border-maison-gold/50 transition-colors duration-500">
                                       <span className="absolute inset-0 bg-maison-gold/10 transform scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-500 ease-out"></span>
                                       <span className="relative z-10 flex items-center gap-4 text-[10px] uppercase tracking-ultra text-maison-gold group-hover/btn:text-white">
                                          Naručite <ArrowUpRight size={14} />
                                       </span>
                                    </button>
                                 </div>
                              </div>
                           </div>
                        </div>

                     </div>
                  </article>
               ))}
            </div>

         </div>
      </section>
   );
};

export default ProductShowcase;