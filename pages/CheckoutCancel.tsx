import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, RefreshCcw } from 'lucide-react';
import { Seo } from '../components/Seo';

export const CheckoutCancel: React.FC = () => {
  return (
    <div className="min-h-screen bg-maison-dark text-maison-cream flex flex-col items-center justify-center px-6 selection:bg-maison-gold selection:text-maison-dark">
      <Seo
        title="Plaćanje prekinuto | Maison de MS"
        description="Plaćanje je prekinuto. Možete pokušati ponovo ili se vratiti na početnu stranicu."
        path="/checkout/cancel"
      />

      {/* Atmospheric glow — amber tint for error state */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-maison-amber/5 rounded-full blur-[160px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg text-center"
      >
        {/* Card */}
        <div className="relative bg-maison-surface/90 backdrop-blur-2xl border border-maison-gold/10 p-12 md:p-16 shadow-[0_40px_80px_rgba(0,0,0,0.5)]">

          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-maison-amber/30" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-maison-amber/30" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-maison-amber/30" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-maison-amber/30" />

          {/* Error Icon */}
          <div className="flex justify-center mb-10">
            <div className="w-20 h-20 rounded-full bg-maison-amber/10 border border-maison-amber/25 flex items-center justify-center">
              <AlertCircle className="w-10 h-10 text-maison-amber" strokeWidth={1} />
            </div>
          </div>

          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-8 h-[1px] bg-maison-amber/40" />
            <span className="text-maison-amber text-[10px] uppercase tracking-section font-medium">Plaćanje Prekinuto</span>
            <span className="w-8 h-[1px] bg-maison-amber/40" />
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl md:text-5xl text-maison-cream mb-4 italic">
            Plaćanje nije uspjelo
          </h1>
          <p className="text-maison-cream/60 font-light text-sm leading-relaxed max-w-sm mx-auto mb-10">
            Proces plaćanja je prekinut ili je došlo do pogreške. Vaša kartica nije terećena. Narudžba ostaje u košarici.
          </p>

          {/* CTAs */}
          <div className="flex flex-col gap-4">
            <Link
              to="/checkout"
              className="group relative overflow-hidden w-full py-4 flex items-center justify-center gap-3 transition-all duration-500"
            >
              <div className="absolute inset-0 border border-maison-gold/40 bg-maison-gold/5 group-hover:bg-maison-gold group-hover:border-maison-gold transition-all duration-500" />
              <span className="relative z-10 flex items-center gap-2 text-[11px] uppercase tracking-ultra text-maison-gold group-hover:text-maison-dark transition-colors duration-500">
                <RefreshCcw size={14} />
                Pokušajte ponovo
              </span>
            </Link>

            <Link
              to="/"
              className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-ultra text-maison-cream/50 hover:text-maison-cream transition-colors py-3"
            >
              <ArrowLeft size={14} />
              Povratak na naslovnicu
            </Link>
          </div>
        </div>

        {/* Bottom tagline */}
        <p className="mt-10 text-[10px] uppercase tracking-section text-maison-stone/50">
          Banja Luka · Maison de MS · {new Date().getFullYear()}
        </p>
      </motion.div>
    </div>
  );
};
