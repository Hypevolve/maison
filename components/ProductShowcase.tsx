
import React, { useState, useEffect } from 'react';
import { PRODUCTS } from '../constants';
import { ArrowUpRight, X, Plus, Minus } from 'lucide-react';
import { Product } from '../types';

export const ProductShowcase: React.FC = () => {
   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
   const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

   // Disable body scroll when modal is open
   useEffect(() => {
      if (selectedProduct) {
         document.body.style.overflow = 'hidden';
      } else {
         document.body.style.overflow = 'unset';
      }
      return () => {
         document.body.style.overflow = 'unset';
      };
   }, [selectedProduct]);

   const toggleAccordion = (id: string) => {
      setActiveAccordion(activeAccordion === id ? null : id);
   };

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
                           <div className={`relative aspect-[3/4] md:aspect-[16/10] overflow-hidden shadow-2xl w-full border border-white/5 ${product.isLimited ? 'border-maison-gold/40' : ''} cursor-pointer`} onClick={() => setSelectedProduct(product)}>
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

                              {/* View Details Hint */}
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/20 backdrop-blur-[2px]">
                                 <span className="px-6 py-3 border border-white/30 rounded-full text-xs text-white uppercase tracking-widest bg-black/40 backdrop-blur-md">
                                    Pogledaj Detalje
                                 </span>
                              </div>
                           </div>
                        </div>

                        {/* Content Card - Floating Glass */}
                        <div className={`w-full relative z-20 reveal-section delay-200 ${index % 2 === 0
                           ? 'lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-32 lg:-ml-16'
                           : 'lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:mt-32 lg:-mr-16'
                           }`}>
                           <div className={`backdrop-blur-2xl bg-[#15100E]/90 border p-8 md:p-12 lg:p-16 relative shadow-[0_20px_60px_rgba(0,0,0,0.6)] ${product.isLimited ? 'border-maison-gold/40 bg-[#1C120F]/95' : 'border-maison-gold/10'}`}>

                              {/* Decorative Corners */}
                              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-maison-gold/40"></div>
                              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-maison-gold/40"></div>

                              <div className="flex flex-col items-start">
                                 <span className="text-maison-gold text-[9px] uppercase tracking-ultra mb-6 flex items-center gap-4">
                                    <span className="w-12 h-[1px] bg-maison-gold/40"></span>
                                    {product.category}
                                    {product.isLimited && (
                                       <span className="ml-2 px-2 py-0.5 border border-maison-gold text-maison-gold text-[8px] rounded-full">LIMITED</span>
                                    )}
                                 </span>

                                 <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-maison-cream mb-6 leading-[1] tracking-tight">
                                    {product.name.split('—')[0]}
                                    <span className="block text-xl md:text-2xl text-maison-gold/70 italic mt-3 font-light tracking-wide font-serif">
                                       {product.name.split('—')[1]}
                                    </span>
                                 </h3>

                                 <p className="text-maison-cream/70 font-light text-sm md:text-base leading-relaxed mb-8 max-w-lg line-clamp-4">
                                    {product.description}
                                 </p>

                                 <button
                                    onClick={() => setSelectedProduct(product)}
                                    className="text-maison-gold text-xs uppercase tracking-widest hover:text-white transition-colors mb-10 pb-1 border-b border-maison-gold/30 hover:border-white/50"
                                 >
                                    Saznaj više
                                 </button>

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

         {/* --- CINEMATIC SPLIT-SCREEN DRAWER (Expert UX Mode) --- */}
         {selectedProduct && (
            <div className="fixed inset-0 z-[100] flex justify-end">

               {/* Backdrop - Click to Close */}
               <div
                  className="absolute inset-0 bg-black/80 backdrop-blur-md animate-fade-in"
                  onClick={() => setSelectedProduct(null)}
               ></div>

               {/* Drawer Container */}
               <div className="relative w-full lg:w-[75vw] max-w-[1400px] h-full bg-[#0F0A08] shadow-2xl animate-slide-in-right flex flex-col lg:flex-row overflow-hidden border-l border-white/5">

                  {/* Close Button - Always visible */}
                  <button
                     onClick={() => setSelectedProduct(null)}
                     className="absolute top-6 right-6 z-[60] p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white/90 hover:text-white hover:bg-white/20 transition-all"
                  >
                     <X size={20} />
                  </button>

                  {/* LEFT COLUMN: Visuals */}
                  {/* Desktop: Full Height / Mobile: Top 35% */}
                  <div className="relative w-full lg:w-[45%] h-[35vh] lg:h-full lg:order-1 bg-[#15100E] flex-shrink-0">
                     <img
                        src={selectedProduct.image}
                        alt={selectedProduct.name}
                        className="w-full h-full object-cover opacity-90"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-[#0F0A08] via-transparent to-transparent opacity-80 lg:opacity-60"></div>
                     <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0F0A08] hidden lg:block"></div>
                  </div>

                  {/* RIGHT COLUMN: Content (Flex Column) */}
                  {/* Desktop: Full Height / Mobile: Remaining Height */}
                  <div className="relative w-full lg:w-[55%] h-[65vh] lg:h-full flex flex-col lg:order-2 bg-[#0F0A08]">

                     {/* Scrollable Content Area */}
                     <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-12 lg:p-20">

                        {/* Header */}
                        <div className="mb-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                           <span className="inline-block px-3 py-1 mb-4 border border-maison-gold/30 rounded-full text-[10px] uppercase tracking-widest text-maison-gold bg-maison-gold/5">
                              {selectedProduct.category}
                           </span>
                           <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-maison-cream leading-[1.1] mb-3">
                              {selectedProduct.name}
                           </h2>
                           <p className="font-serif text-2xl text-maison-gold italic">
                              {selectedProduct.price} BAM
                           </p>
                        </div>

                        {/* The Ritual (Description) */}
                        <div className="mb-12 space-y-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                           <h3 className="text-[10px] uppercase tracking-ultra text-white/40 mb-2 border-b border-white/5 pb-2">Ritual</h3>
                           <p className="text-base md:text-lg text-maison-cream/90 font-light leading-relaxed font-serif">
                              {selectedProduct.description}
                           </p>
                           {selectedProduct.longDescription && (
                              <p className="text-sm md:text-base text-maison-cream/60 font-light leading-relaxed">
                                 {selectedProduct.longDescription}
                              </p>
                           )}
                        </div>

                        {/* Benefits Grid */}
                        {selectedProduct.benefits && (
                           <div className="mb-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                              <h3 className="text-[10px] uppercase tracking-ultra text-white/40 mb-4 border-b border-white/5 pb-2">Benefiti</h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                 {selectedProduct.benefits.map((benefit, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                       <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 text-maison-gold text-[10px]">
                                          {i + 1}
                                       </div>
                                       <span className="text-maison-cream/80 font-light text-xs md:text-sm pt-1">{benefit}</span>
                                    </div>
                                 ))}
                              </div>
                           </div>
                        )}

                        {/* Accordions (Usage & INCI) */}
                        <div className="space-y-3 pb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>

                           {/* Usage Accordion */}
                           {selectedProduct.usage && (
                              <div className="border border-white/10 rounded-lg overflow-hidden bg-white/5 transition-colors hover:bg-white/10">
                                 <button
                                    onClick={() => toggleAccordion('usage')}
                                    className="w-full flex items-center justify-between p-5 text-left"
                                 >
                                    <span className="text-xs uppercase tracking-widest text-maison-cream/90">Način Upotrebe</span>
                                    {activeAccordion === 'usage' ? <Minus size={14} className="text-maison-gold" /> : <Plus size={14} className="text-maison-gold/50" />}
                                 </button>
                                 <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeAccordion === 'usage' ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                                    <div className="p-5 pt-0 text-maison-cream/70 font-light text-sm leading-relaxed">
                                       {selectedProduct.usage}
                                    </div>
                                 </div>
                              </div>
                           )}

                           {/* INCI Accordion */}
                           {selectedProduct.inci && (
                              <div className="border border-white/10 rounded-lg overflow-hidden bg-white/5 transition-colors hover:bg-white/10">
                                 <button
                                    onClick={() => toggleAccordion('inci')}
                                    className="w-full flex items-center justify-between p-5 text-left"
                                 >
                                    <span className="text-xs uppercase tracking-widest text-maison-cream/90">Sastojci (INCI)</span>
                                    {activeAccordion === 'inci' ? <Minus size={14} className="text-maison-gold" /> : <Plus size={14} className="text-maison-gold/50" />}
                                 </button>
                                 <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeAccordion === 'inci' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                                    <div className="p-5 pt-0 text-[10px] text-maison-cream/50 font-mono leading-relaxed uppercase tracking-wide">
                                       {selectedProduct.inci}
                                    </div>
                                 </div>
                              </div>
                           )}

                        </div>

                     </div>

                     {/* Fixed Footer CTA (Flex Item) */}
                     <div className="w-full p-6 bg-[#0F0A08] border-t border-white/10 z-20 flex-shrink-0">
                        <button className="w-full py-4 bg-maison-gold hover:bg-white text-[#0F0A08] font-medium tracking-widest uppercase text-xs transition-colors duration-300 flex items-center justify-center gap-3">
                           Naruči <ArrowUpRight size={16} />
                        </button>
                     </div>

                  </div>

               </div>
            </div>
         )}

      </section>
   );
};
