import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { LegalBackground } from '../components/LegalBackground';
import { Seo } from '../components/Seo';

export const CookiePolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-maison-dark pt-20">
      <LegalBackground title="Politika Kolačića" />
      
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
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">1. Šta su kolačići?</h2>
                <p>
                  Kolačići (Cookies) su male tekstualne datoteke koje web stranica pohranjuje na vaš uređaj radi poboljšanja korisničkog iskustva, analize prometa i personalizacije sadržaja.
                </p>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">2. Koje kolačiće koristimo?</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-maison-cream font-medium mb-3">Neophodni kolačići</h3>
                    <p>Ovi kolačići su ključni za funkcioniranje stranice (npr. košarica, prijava u admin panel). Bez njih stranica ne bi radila ispravno.</p>
                  </div>
                  <div>
                    <h3 className="text-maison-cream font-medium mb-3">Analitički kolačići</h3>
                    <p>Koristimo ih za prikupljanje anonimnih informacija o tome kako korisnici koriste našu stranicu (npr. Google Analytics), što nam pomaže u poboljšanju performansi.</p>
                  </div>
                  <div>
                    <h3 className="text-maison-cream font-medium mb-3">Funkcionalni kolačići</h3>
                    <p>Omogućuju stranici da zapamti vaše odabire (npr. jezik ili jezik sesije).</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">3. Kako upravljati kolačićima?</h2>
                <p>
                  Većina web preglednika omogućuje vam kontrolu kolačića putem postavki preglednika. Imajte na umu da onemogućavanje određenih kolačića može utjecati na funkcionalnost stranice.
                </p>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">4. Kontakt</h2>
                <p>
                  Za sva pitanja u vezi s našom upotrebom kolačića, slobodno nas kontaktirajte na contact@maisondems.com.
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
