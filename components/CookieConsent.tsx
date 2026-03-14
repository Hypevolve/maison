
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Cookie } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CookieConsent: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('maison-cookie-consent');
        if (!consent) {
            // Delay appearance for better UX
            const timer = setTimeout(() => setIsVisible(true), 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('maison-cookie-consent', 'true');
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    className="fixed bottom-6 left-6 right-6 md:left-auto md:right-12 md:max-w-md z-[100]"
                >
                    <div className="bg-[#1C120F]/95 backdrop-blur-xl border border-maison-gold/20 p-6 md:p-8 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden group">
                        {/* Decorative background flare */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-maison-gold/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-maison-gold/10 transition-all duration-500"></div>
                        
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-maison-gold/10 flex items-center justify-center text-maison-gold">
                                    <Cookie size={20} strokeWidth={1.5} />
                                </div>
                                <h3 className="font-serif text-xl text-maison-gold italic">Kolačići & Privatnost</h3>
                            </div>

                            <p className="text-sm text-maison-cream/70 leading-relaxed mb-6">
                                Koristimo kolačiće kako bismo osigurali najbolje iskustvo na našoj stranici. Nastavkom pregleda prihvatate našu{' '}
                                <Link to="/cookie-policy" className="text-maison-gold hover:underline underline-offset-4">politiku kolačića</Link>.
                            </p>

                            <div className="flex items-center gap-4">
                                <button
                                    onClick={handleAccept}
                                    className="flex-1 bg-maison-gold text-maison-dark py-3 px-6 text-xs uppercase tracking-ultra font-semibold hover:bg-[#FFF0D4] transition-colors duration-300"
                                >
                                    Prihvati sve
                                </button>
                                <button
                                    onClick={() => setIsVisible(false)}
                                    className="p-3 text-maison-cream/50 hover:text-maison-gold transition-colors duration-300"
                                    aria-label="Zatvori"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
