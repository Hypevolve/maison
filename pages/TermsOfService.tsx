import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { LegalBackground } from '../components/LegalBackground';
import { Seo } from '../components/Seo';

export const TermsOfService: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-maison-dark pt-20">
      <LegalBackground title="Uslovi Prodaje" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 mt-[40vh]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-maison-surface/80 backdrop-blur-xl border border-maison-gold/10 p-8 md:p-12 rounded-sm shadow-2xl"
        >
          <div className="prose prose-invert prose-maison max-w-none">
            <p className="text-maison-stone mb-8 italic">
              Zadnje ažuriranje: 14. ožujka 2026.
            </p>

            <div className="space-y-12 text-maison-cream/80 font-sans leading-relaxed">
              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">1. Opšte odredbe</h2>
                <p>
                  Ovi uslovi prodaje definišu postupak naručivanja, plaćanja, isporuke i reklamacije proizvoda ponuđenih na web stranici Maison de MS, kojom upravlja Eminent Consulting d.o.o. korištenjem ove stranice, prihvatate ove uslove u cijelosti.
                </p>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">2. Podaci o Kompaniji</h2>
                <div className="bg-white/5 border border-maison-gold/10 p-6 rounded-sm">
                  <p className="font-serif text-lg mb-2 text-maison-gold">Eminent Consulting d.o.o.</p>
                  <p className="mb-1">JIB: 4405410390005</p>
                  <p className="mb-1">MBS: 57-01-0196-25</p>
                  <p className="mb-1">Sjedište: Banja Luka, Bosna i Hercegovina</p>
                </div>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">3. Cijene i Plaćanje</h2>
                <p>
                  Sve cijene na web stranici su iskazane u KM (Konvertibilna Marka). Zadržavamo pravo promjene cijena bez prethodne najave. Plaćanje se vrši putem podržanih metoda navedenih u trenutku kupovine (online plaćanje ili pouzeće).
                </p>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">4. Isporuka</h2>
                <p>
                  Isporuka se vrši na području Bosne i Hercegovine i međunarodno, prema uslovima dostavnih službi s kojima surađujemo. Maison de MS nastoji isporučiti proizvode u najkraćem mogućem roku, ali ne preuzima odgovornost za kašnjenja uzrokovana višim silama ili problemima u dostavnim službama.
                </p>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">5. Intelektualno Vlasništvo</h2>
                <p>
                  Sadržaj ove web stranice, uključujući slike, tekstove, logotipe i nazive proizvoda, intelektualno je vlasništvo Eminent Consulting d.o.o. Neovlašteno kopiranje ili korištenje materijala kažnjivo je zakonom.
                </p>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">6. Izmjene Uslova</h2>
                <p>
                  Eminent Consulting d.o.o. zadržava pravo izmjene ovih uslova u bilo kojem trenutku. Izmjene stupaju na snagu danom objave na stranici.
                </p>
              </section>

              <section className="pt-12 border-t border-maison-gold/10">
                <p className="text-xs uppercase tracking-widest text-maison-gold/50">
                  Zadnja izmjena: 14. Mart 2026.
                </p>
              </section>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
        </section>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
