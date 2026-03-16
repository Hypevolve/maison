import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Home, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { Seo } from '../components/Seo';

export const CheckoutSuccess: React.FC = () => {
  const { clearCart } = useCart();
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get('order_number');

  useEffect(() => {
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-maison-dark text-maison-cream flex flex-col items-center justify-center px-6 selection:bg-maison-gold selection:text-maison-dark">
      <Seo
        title="Narudžba uspješna | Maison de MS"
        description="Hvala na narudžbi — Maison de MS."
        path="/checkout/success"
      />

      {/* Atmospheric glow */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-maison-gold/5 rounded-full blur-[160px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg text-center"
      >
        {/* Card */}
        <div className="relative bg-maison-surface/90 backdrop-blur-2xl border border-maison-gold/15 p-12 md:p-16 shadow-[0_40px_80px_rgba(0,0,0,0.5)]">

          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-maison-gold/40" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-maison-gold/40" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-maison-gold/40" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-maison-gold/40" />

          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 18 }}
            className="flex justify-center mb-10"
          >
            <div className="w-20 h-20 rounded-full bg-maison-gold/10 border border-maison-gold/30 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-maison-gold" strokeWidth={1} />
            </div>
          </motion.div>

          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-8 h-[1px] bg-maison-gold/40" />
            <span className="text-maison-gold text-[10px] uppercase tracking-section font-medium">Narudžba Zaprimljena</span>
            <span className="w-8 h-[1px] bg-maison-gold/40" />
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl md:text-5xl text-maison-cream mb-4 italic">
            Hvala Vam
          </h1>
          <p className="text-maison-cream/60 font-light text-sm leading-relaxed max-w-sm mx-auto mb-10">
            Vaša transakcija je uspješno provedena. Narudžba je u obradi — potvrdu ćete primiti na email.
          </p>

          {/* Order Number */}
          {orderNumber && (
            <div className="mb-10 py-4 px-6 border border-maison-gold/15 bg-maison-gold/[0.04]">
              <p className="text-[9px] uppercase tracking-section text-maison-stone mb-2">Broj narudžbe</p>
              <p className="font-mono text-base text-maison-cream">{orderNumber}</p>
            </div>
          )}

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="group flex items-center justify-center gap-3 text-[11px] uppercase tracking-ultra text-maison-cream/60 hover:text-maison-gold transition-colors py-3"
            >
              <Home size={14} />
              Naslovnica
            </Link>
            <Link
              to="/#collection"
              className="group relative overflow-hidden px-8 py-4 flex items-center justify-center gap-3 transition-all duration-500"
            >
              <div className="absolute inset-0 border border-maison-gold/40 bg-maison-gold/5 group-hover:bg-maison-gold group-hover:border-maison-gold transition-all duration-500" />
              <span className="relative z-10 flex items-center gap-2 text-[11px] uppercase tracking-ultra text-maison-gold group-hover:text-maison-dark transition-colors duration-500">
                <ShoppingBag size={14} />
                Nastavi kupovinu
              </span>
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
