import React from 'react';

// NOTE: I have updated this to a new placeholder that matches the style of your attachment.
// To use your specific image, upload it to your project (e.g. public folder) and replace this URL with the path (e.g., "/marina.jpg").
const FOUNDER_IMAGE = "/images/marina.png";

interface StorySectionProps {
   imageSrc: string;
   imageAlt: string;
   badgeText: string;
   badgeTitle: string;
   sectionTitle: string;
   title: React.ReactNode;
   quote?: string;
   children: React.ReactNode;
   reversed?: boolean;
}

export const StorySection: React.FC<StorySectionProps> = ({
   imageSrc,
   imageAlt,
   badgeText,
   badgeTitle,
   sectionTitle,
   title,
   quote,
   children,
   reversed = false
}) => {
   return (
      <section className="relative py-32 md:py-48 bg-maison-dark overflow-hidden">

         {/* Shared Atmospheric Elements */}
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-maison-gold/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen opacity-40"></div>
         <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-maison-amber/5 rounded-full blur-[100px] pointer-events-none mix-blend-screen opacity-20"></div>

         {/* Decorative vertical line matching ProductShowcase */}
         <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-maison-gold/10 to-transparent hidden lg:block"></div>

         <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">

            <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center ${reversed ? 'auto-cols-fr' : ''}`}>

               {/* Image Column with Cinematic Frame */}
               <div className={`lg:col-span-5 relative reveal-section ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/5 shadow-2xl">
                     <img
                        src={imageSrc}
                        alt={imageAlt}
                        width="600"
                        height="800"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-105"
                     />
                     {/* Cinematic Overlay to blend with dark background */}
                     <div className="absolute inset-0 bg-gradient-to-t from-maison-dark via-transparent to-transparent opacity-60"></div>
                     <div className="absolute inset-0 border border-maison-gold/10"></div>
                  </div>

                  {/* Floating Name Tag */}
                  <div className={`absolute -bottom-6 bg-maison-surface border border-maison-gold/20 p-6 shadow-xl hidden md:block ${reversed ? '-left-6' : '-right-6'}`}>
                     <span className="block text-maison-gold text-[10px] uppercase tracking-ultra mb-1">{badgeText}</span>
                     <span className="font-serif text-2xl text-maison-cream italic">{badgeTitle}</span>
                  </div>
               </div>

               {/* Right Column: Story in Glass Card */}
               <div className={`lg:col-span-7 reveal-section delay-200 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="backdrop-blur-2xl bg-maison-surface/90 border border-maison-gold/10 p-8 md:p-12 lg:p-16 relative shadow-[0_20px_60px_rgba(0,0,0,0.6)]">

                     {/* Decorative Corners */}
                     <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-maison-gold/40"></div>
                     <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-maison-gold/40"></div>

                     {/* Header */}
                     <div className="mb-10">
                        <span className="text-maison-gold text-[10px] tracking-ultra uppercase mb-6 flex items-center gap-4">
                           <span className="w-8 h-[1px] bg-maison-gold/60"></span>
                           {sectionTitle}
                        </span>
                        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-maison-cream leading-[1.1]">
                           {title}
                        </h2>
                     </div>

                     {/* Content */}
                     <div className="prose prose-invert prose-lg max-w-none text-maison-cream/70 font-light text-justify space-y-6 text-sm md:text-base leading-relaxed">
                        {children}
                     </div>

                     {/* Quote Footer -- Only render if quote is provided */}
                     {quote && (
                        <div className="mt-12 pt-8 border-t border-maison-gold/10">
                           <p className="font-serif text-xl md:text-2xl text-maison-cream/90 italic leading-relaxed text-center">
                              "{quote}"
                           </p>
                        </div>
                     )}

                  </div>
               </div>

            </div>

         </div>
      </section>
   );
}

export const BrandStory: React.FC = () => {
   return (
      <div id="story">
         <StorySection
            imageSrc={FOUNDER_IMAGE}
            imageAlt="Marina Ševkušić"
            badgeText="Osnivač & Kreator"
            badgeTitle="Marina Ševkušić"
            sectionTitle="Vizija"
            title={
               <>
                  Naslijeđe <br />
                  <span className="italic text-maison-gold">Otpora i Gracioznosti</span>
               </>
            }
            quote="Prava ljepota počinje onog trenutka kada se prestanete izvinjavati za ono što jeste."
         >
            <p>
               <span className="text-maison-gold text-lg font-serif italic mr-1">"Postoje trenuci koji nas oblikuju."</span> Ne zato što smo ih željeli, već zato što smo ih morali preživjeti. Prije mnogo godina zakoračila sam u svijet gdje se uspjeh mjeri titulama, a vrijednost obimom. Vjerovala sam da će moj trud, znanje i iskrena namjera pronaći svoje mjesto. Umjesto toga, suočila sam se s predrasudama.
            </p>
            <p>
               U svijetu gdje istina često ne ispliva na površinu, izabrala sam dostojanstvo. Dala sam obećanje svom ocu: nikada ne pognuti glavu pred nepravdom i nikada ne postati ono protiv čega sam se borila. Nije bilo lako. Ali kada svijet zatvori vrata, pravi put često počinje upravo tu.
            </p>
            <p>
               Shvatila sam: ako mi neće ustupiti prostor, stvorit ću ga sama. Tako je rođena <span className="text-maison-gold">Maison de MS</span>. Kruna u našem logotipu nije ukras. To je simbol pobjede. Ne pobjede nad drugima, već pobjede nad samim sobom.
            </p>
         </StorySection>
      </div>
   );
};
