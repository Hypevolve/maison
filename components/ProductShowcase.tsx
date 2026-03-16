import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { PRODUCTS } from '../constants';
import { ArrowUpRight, X, Plus, Minus, Droplets, FlaskConical, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { useLenis } from './LenisProvider';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';
import { cn } from '../lib/utils';
import { trackEvent } from '../lib/analytics';

export const ProductShowcase: React.FC = () => {
   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
   const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
   const { lenis } = useLenis();
   const { addToCart } = useCart();

   // Lock background scroll when drawer is open
   useEffect(() => {
      if (selectedProduct) {
         // Stop Lenis smooth scroll (desktop only — lenis is null on mobile)
         lenis?.stop();
         // Fallback for mobile / non-Lenis environments
         document.body.style.overflow = 'hidden';
         document.documentElement.classList.add('product-detail-open');
      } else {
         lenis?.start();
         document.body.style.overflow = '';
         document.documentElement.classList.remove('product-detail-open');
      }
      return () => {
         lenis?.start();
         document.body.style.overflow = '';
         document.documentElement.classList.remove('product-detail-open');
      };
   }, [selectedProduct, lenis]);

   const toggleAccordion = (id: string) => {
      setActiveAccordion(activeAccordion === id ? null : id);
   };

   const openProduct = (product: Product) => {
      setActiveAccordion(null);
      setSelectedProduct(product);
      trackEvent('view_product', { product_id: product.id, product_name: product.name });
   };

   const closeProduct = () => {
      setSelectedProduct(null);
   };

   const handleAddToCart = (e: React.MouseEvent, product: Product) => {
      e.stopPropagation();
      addToCart(product, 1);
      trackEvent('add_to_cart', { product_id: product.id, product_name: product.name, value: product.price, currency: 'BAM' });
      toast.success('Proizvod je dodan', {
         description: product.name,
         icon: <ShoppingBag size={16} />
      });
   };

   const renderText = (text: string) => {
      return text.split('\n').filter(Boolean).map((paragraph, i) => (
         <p key={i} className="mb-4 last:mb-0">{paragraph}</p>
      ));
   };

   return (
      <section id="collection" className="relative py-32 md:py-48 overflow-hidden bg-maison-dark">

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

                     <div className={`flex flex-col lg:grid lg:grid-cols-12 items-center relative w-full`}>

                        {/* Image Container */}
                        <div className={`w-full relative z-10 reveal-section delay-100 mb-12 lg:mb-0 ${index % 2 === 0
                           ? 'lg:col-span-8 lg:col-start-1 lg:row-start-1'
                           : 'lg:col-span-8 lg:col-start-5 lg:row-start-1'
                           }`}>
                           <div className={`relative aspect-[3/4] md:aspect-[16/10] overflow-hidden shadow-2xl w-full border border-white/5 ${product.isLimited ? 'border-maison-gold/40' : ''} cursor-pointer`} onClick={() => openProduct(product)}>
                              <img
                                 src={product.image}
                                 alt={product.name}
                                 width="854"
                                 height="480"
                                 loading="lazy"
                                 decoding="async"
                                 className="w-full h-full object-cover transition-all duration-[2s] ease-in-out group-hover:scale-110 group-hover:grayscale-0 grayscale-[20%]"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-maison-dark via-transparent to-transparent opacity-80"></div>

                           </div>
                        </div>

                        {/* Content Card */}
                        <div className={`w-full relative z-20 reveal-section delay-200 ${index % 2 === 0
                           ? 'lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-32 lg:-ml-16'
                           : 'lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:mt-32 lg:-mr-16'
                           }`}>
                           <div className={`backdrop-blur-2xl bg-maison-surface/90 border p-8 md:p-12 lg:p-16 relative shadow-[0_20px_60px_rgba(0,0,0,0.6)] ${product.isLimited ? 'border-maison-gold/40 bg-maison-charcoal/95' : 'border-maison-gold/10'}`}>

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
                                    onClick={() => openProduct(product)}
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
                                     <span className="font-serif text-3xl text-maison-gold italic">
                                        {product.available !== false ? `${product.price.toFixed(2).replace('.', ',')} KM` : 'Uskoro'}
                                     </span>
                                     {product.id === 'p3' ? (
                                        <a 
                                           href={`mailto:shop@maisondems.com?subject=Upit za ${product.name}`}
                                           className="group/btn relative overflow-hidden px-8 py-4 border border-maison-gold/20 hover:border-maison-gold/50 cursor-pointer block"
                                        >
                                           <span className="absolute inset-0 bg-maison-gold/10 transform scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-500 ease-out"></span>
                                           <span className="relative z-10 flex items-center gap-4 text-[10px] uppercase tracking-ultra text-maison-gold group-hover/btn:text-white">
                                              Upit za kupovinu <ArrowUpRight size={14} />
                                           </span>
                                        </a>
                                     ) : (
                                        <button 
                                          onClick={(e) => product.available !== false && handleAddToCart(e, product)}
                                          disabled={product.available === false}
                                          aria-label={product.available !== false ? `Dodaj u košaricu ${product.name}` : 'Proizvod uskoro dostupan'} 
                                          className={cn(
                                            "group/btn relative overflow-hidden px-8 py-4 border transition-colors duration-500 block",
                                            product.available === false 
                                              ? "border-white/5 cursor-not-allowed opacity-50" 
                                              : "border-maison-gold/20 hover:border-maison-gold/50 cursor-pointer"
                                          )}
                                        >
                                           <span className="absolute inset-0 bg-maison-gold/10 transform scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-500 ease-out"></span>
                                           <span className="relative z-10 flex items-center gap-4 text-[10px] uppercase tracking-ultra text-maison-gold group-hover/btn:text-white">
                                              {product.available !== false ? 'Dodaj u košaricu' : 'Uskoro'} <ArrowUpRight size={14} />
                                           </span>
                                        </button>
                                     )}
                                 </div>
                              </div>
                           </div>
                        </div>

                     </div>
                  </article>
               ))}
            </div>

         </div>

         {/* Product Detail Drawer — Portal */}
         {selectedProduct && createPortal(
            <div
               className="product-detail-drawer fixed inset-0 z-[9999] flex justify-end"
               onWheel={(e) => e.stopPropagation()}
            >

               {/* Backdrop */}
               <div
                  className="absolute inset-0 bg-black/80 backdrop-blur-md animate-fade-in"
                  onClick={closeProduct}
               ></div>

               {/* Drawer */}
               <div className="relative w-full lg:w-[75vw] max-w-[1400px] h-full bg-maison-dark shadow-2xl animate-slide-in-right flex flex-col lg:flex-row border-l border-white/5">

                  {/* Close Button */}
                  <button
                     onClick={closeProduct}
                     className="absolute top-6 right-6 z-[60] p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white/90 hover:text-white hover:bg-white/20 transition-all"
                  >
                     <X size={20} />
                  </button>

                  {/* LEFT: Image */}
                  <div className="relative w-full lg:w-[45%] h-[35vh] lg:h-full flex-shrink-0 bg-maison-surface">
                     <img
                        src={selectedProduct.image}
                        alt={selectedProduct.name}
                        className="w-full h-full object-cover opacity-90"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-maison-dark via-transparent to-transparent opacity-80 lg:opacity-60"></div>
                     <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-maison-dark hidden lg:block"></div>
                  </div>

                  {/* RIGHT: Content */}
                  <div className="relative w-full lg:w-[55%] flex flex-col flex-1 min-h-0 bg-maison-dark">

                     {/* Scrollable Area */}
                     <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar">
                        <div className="p-6 md:p-12 lg:p-20">

                           {/* Header */}
                           <div className="mb-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                              <span className="inline-block px-3 py-1 mb-4 border border-maison-gold/30 rounded-full text-[10px] uppercase tracking-widest text-maison-gold bg-maison-gold/5">
                                 {selectedProduct.category}
                              </span>
                              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-maison-cream leading-[1.1] mb-3">
                                 {selectedProduct.name}
                              </h2>
                              <p className="font-serif text-2xl text-maison-gold italic">
                                 {selectedProduct.available !== false ? `${selectedProduct.price.toFixed(2).replace('.', ',')} KM` : 'Uskoro'}
                              </p>
                           </div>

                           {/* Ritual */}
                           <div className="mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                              <h3 className="text-[10px] uppercase tracking-ultra text-white/40 mb-4 border-b border-white/5 pb-2">Ritual</h3>
                              <div className="text-base md:text-lg text-maison-cream/90 font-light leading-relaxed font-serif">
                                 {renderText(selectedProduct.description)}
                              </div>
                              {selectedProduct.longDescription && (
                                 <div className="mt-6 text-sm md:text-base text-maison-cream/60 font-light leading-relaxed">
                                    {renderText(selectedProduct.longDescription)}
                                 </div>
                              )}
                           </div>

                           {/* Benefits */}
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

                           {/* Premium Accordions */}
                           <div className="space-y-4 pb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>

                              {/* Usage */}
                              {selectedProduct.usage && (
                                 <div className={`border rounded-xl overflow-hidden transition-all duration-300 ${activeAccordion === 'usage' ? 'border-maison-gold/30 bg-maison-gold/5' : 'border-white/10 bg-white/[0.03]'}`}>
                                    <button
                                       onClick={() => toggleAccordion('usage')}
                                       className="w-full flex items-center justify-between p-5 md:p-6 text-left group/acc"
                                    >
                                       <div className="flex items-center gap-3">
                                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors duration-300 ${activeAccordion === 'usage' ? 'bg-maison-gold/20 text-maison-gold' : 'bg-white/5 text-white/40'}`}>
                                             <Droplets size={16} />
                                          </div>
                                          <span className={`text-xs uppercase tracking-widest transition-colors duration-300 ${activeAccordion === 'usage' ? 'text-maison-gold' : 'text-maison-cream/80'}`}>Način Upotrebe</span>
                                       </div>
                                       <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${activeAccordion === 'usage' ? 'bg-maison-gold/20 rotate-0' : 'bg-white/5 rotate-0'}`}>
                                          {activeAccordion === 'usage' ? <Minus size={14} className="text-maison-gold" /> : <Plus size={14} className="text-white/40" />}
                                       </div>
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeAccordion === 'usage' ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                                       <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
                                          <div className="border-t border-maison-gold/10 pt-4">
                                             <p className="text-maison-cream/70 font-light text-sm leading-relaxed">
                                                {selectedProduct.usage}
                                             </p>
                                          </div>
                                       </div>
                                    </div>
                                 </div>
                              )}

                              {/* INCI */}
                              {selectedProduct.inci && (
                                 <div className={`border rounded-xl overflow-hidden transition-all duration-300 ${activeAccordion === 'inci' ? 'border-maison-gold/30 bg-maison-gold/5' : 'border-white/10 bg-white/[0.03]'}`}>
                                    <button
                                       onClick={() => toggleAccordion('inci')}
                                       className="w-full flex items-center justify-between p-5 md:p-6 text-left group/acc"
                                    >
                                       <div className="flex items-center gap-3">
                                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors duration-300 ${activeAccordion === 'inci' ? 'bg-maison-gold/20 text-maison-gold' : 'bg-white/5 text-white/40'}`}>
                                             <FlaskConical size={16} />
                                          </div>
                                          <span className={`text-xs uppercase tracking-widest transition-colors duration-300 ${activeAccordion === 'inci' ? 'text-maison-gold' : 'text-maison-cream/80'}`}>Sastojci (INCI)</span>
                                       </div>
                                       <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${activeAccordion === 'inci' ? 'bg-maison-gold/20' : 'bg-white/5'}`}>
                                          {activeAccordion === 'inci' ? <Minus size={14} className="text-maison-gold" /> : <Plus size={14} className="text-white/40" />}
                                       </div>
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeAccordion === 'inci' ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                       <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
                                          <div className="border-t border-maison-gold/10 pt-4">
                                             <p className="text-[11px] text-maison-cream/50 font-light leading-relaxed tracking-wide">
                                                {selectedProduct.inci}
                                             </p>
                                          </div>
                                       </div>
                                    </div>
                                 </div>
                              )}

                           </div>

                        </div>
                     </div>

                     {/* Fixed Footer CTA */}
                     <div className="w-full p-6 bg-maison-dark border-t border-white/10 flex-shrink-0">
                        {selectedProduct.id === 'p3' ? (
                           <a 
                              href={`mailto:shop@maisondems.com?subject=Upit za ${selectedProduct.name}`}
                              className="w-full py-4 font-medium tracking-widest uppercase text-xs bg-maison-gold hover:bg-white text-maison-dark transition-colors duration-300 flex items-center justify-center gap-3 cursor-pointer"
                           >
                              Upit za kupovinu <ArrowUpRight size={16} />
                           </a>
                        ) : (
                           <button 
                              onClick={(e) => selectedProduct.available !== false && handleAddToCart(e, selectedProduct)}
                              disabled={selectedProduct.available === false}
                              className={cn(
                                "w-full py-4 font-medium tracking-widest uppercase text-xs transition-colors duration-300 flex items-center justify-center gap-3",
                                selectedProduct.available === false
                                  ? "bg-white/5 text-white/20 cursor-not-allowed"
                                  : "bg-maison-gold hover:bg-white text-maison-dark cursor-pointer"
                              )}
                           >
                              {selectedProduct.available !== false ? 'Dodaj u košaricu' : 'Uskoro'} <ArrowUpRight size={16} />
                           </button>
                        )}
                     </div>

                  </div>

               </div>
            </div>,
            document.body
         )}

      </section>
   );
};
