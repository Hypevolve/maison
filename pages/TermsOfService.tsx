
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export const TermsOfService: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen pt-40 pb-24 px-6 md:px-12">
            <div className="max-w-[1000px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-maison-gold text-xs uppercase tracking-[0.4em] mb-4 block">Pravne Informacije</span>
                    <h1 className="font-serif text-5xl md:text-7xl mb-16 text-transparent bg-clip-text bg-gradient-to-b from-maison-gold via-[#FFF0D4] to-maison-gold tracking-tight">
                        Uslovi <span className="italic">Prodaje</span>
                    </h1>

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
                                <p className="mb-1">Banja Luka, Bosna i Hercegovina</p>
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
                </motion.div>
            </div>
        </div>
    );
};
