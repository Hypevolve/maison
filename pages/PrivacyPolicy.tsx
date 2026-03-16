import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { LegalBackground } from '../components/LegalBackground';

export const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-maison-dark pt-20">
      <Seo
        title="Politika privatnosti | Maison de MS"
        description="Politika privatnosti Maison de MS."
        path="/privacy-policy"
      />
      <LegalBackground title="Politika Privatnosti" />
      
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
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">1. Uvod</h2>
                <p>
                  Vaša privatnost je od najveće važnosti za Maison de MS (Eminent Consulting d.o.o.). Ova Politika privatnosti objašnjava kako prikupljamo, koristimo, štitimo i dijelimo vaše lične podatke kada posjetite našu web stranicu ili koristite naše usluge.
                </p>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">2. Podaci o Voditelju Obrade</h2>
                <div className="bg-white/5 border border-maison-gold/10 p-6 rounded-sm">
                  <p className="font-serif text-lg mb-2 text-maison-gold">Eminent Consulting d.o.o.</p>
                  <p className="mb-1">JIB: 4405410390005</p>
                  <p className="mb-1">MBS: 57-01-0196-25</p>
                  <p className="mb-1">Sjedište: Banja Luka, Bosna i Hercegovina</p>
                  <p>Email: contact@maisondems.com</p>
                </div>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">3. Podaci Koje Prikupljamo</h2>
                <p className="mb-4">Prikupljamo podatke koje nam dobrovoljno dajete kao što su:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Ime i prezime</li>
                  <li>Email adresa</li>
                  <li>Broj telefona</li>
                  <li>Adresa dostave</li>
                </ul>
                <p>Također automatski prikupljamo određene podatke o vašem uređaju i interakciji sa stranicom putem kolačića.</p>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">4. Svrha Obrade</h2>
                <p className="mb-4">Vaše podatke koristimo isključivo za:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Obradu i dostavu vaših narudžbi.</li>
                  <li>Komunikaciju u vezi s vašim upitima (Contact Form).</li>
                  <li>Slanje newslettera (samo uz vašu izričitu privolu).</li>
                  <li>Poboljšanje korisničkog iskustva na našoj stranici.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">5. Sigurnost Podataka</h2>
                <p>
                  Implementirali smo vrhunske sigurnosne mjere kako bismo zaštitili vaše podatke od neovlaštenog pristupa, gubitka ili zloupotrebe. Pristup vašim ličnim podacima strogo je ograničen na zaposlenike koji te podatke moraju znati u svrhu pružanja usluge.
                </p>
              </section>

              <section>
                <h2 className="text-maison-gold font-serif text-2xl mb-6 italic">6. Vaša Prava</h2>
                <p>
                  Imate pravo zatražiti pristup svojim podacima, njihovu ispravku ili brisanje, kao i pravo na ograničenje obrade i prenosivost podataka. Svoje pravo možete ostvariti slanjem zahtjeva na contact@maisondems.com.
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
