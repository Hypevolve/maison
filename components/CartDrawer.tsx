import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { useLenis } from './LenisProvider';

export const CartDrawer: React.FC = () => {
  const { isCartOpen, closeCart, items, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();
  const { lenis } = useLenis();

  useEffect(() => {
    if (isCartOpen) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
      document.documentElement.classList.add('cart-open');
    } else {
      lenis?.start();
      document.body.style.overflow = '';
      document.documentElement.classList.remove('cart-open');
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = '';
      document.documentElement.classList.remove('cart-open');
    };
  }, [isCartOpen, lenis]);

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9998]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-maison-charcoal border-l border-white/5 shadow-2xl z-[9999] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-maison-gold" size={20} />
                <h2 className="font-serif text-xl md:text-2xl tracking-wide text-maison-cream">Vaša Košarica</h2>
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-full hover:bg-white/5 text-maison-cream/70 hover:text-maison-cream transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-maison-cream/50">
                  <ShoppingBag size={48} className="text-white/10" strokeWidth={1} />
                  <p className="font-light tracking-wide">Vaša košarica je trenutno prazna.</p>
                  <button
                    onClick={closeCart}
                    className="mt-4 text-maison-gold text-xs uppercase tracking-widest hover:text-white transition-colors border-b border-maison-gold/30 hover:border-white/50 pb-1"
                  >
                    Nastavite s kupovinom
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 border border-white/5 rounded-xl bg-white/[0.02] relative group cursor-default">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="absolute top-4 right-4 text-white/20 hover:text-red-400 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all rounded-full hover:bg-white/5 p-1"
                      aria-label="Ukloni proizvod"
                    >
                      <Trash2 size={16} />
                    </button>
                    <div className="w-20 h-24 flex-shrink-0 bg-maison-dark rounded-md overflow-hidden border border-white/5">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-80" />
                    </div>
                    <div className="flex flex-col justify-between flex-1 py-1">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-maison-gold/80 block mb-1">
                          {item.category}
                        </span>
                        <h3 className="font-serif text-base text-maison-cream leading-tight pr-6">
                          {item.name}
                        </h3>
                      </div>
                      <div className="flex items-end justify-between mt-4">
                        <div className="flex items-center gap-3 border border-white/10 rounded-full px-2 py-1 bg-black/20">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="text-white/40 hover:text-white transition-colors p-1 cursor-pointer disabled:cursor-not-allowed"
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-maison-cream/90 text-sm font-light w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="text-white/40 hover:text-white transition-colors p-1 cursor-pointer"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="font-serif text-lg text-maison-gold italic">
                          {item.price * item.quantity} BAM
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-maison-dark">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-maison-cream/70 text-sm tracking-wide">Ukupno:</span>
                  <span className="font-serif text-3xl text-maison-gold italic">{cartTotal} BAM</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-maison-gold hover:bg-white text-maison-dark font-medium tracking-widest uppercase text-xs transition-colors duration-300 cursor-pointer">
                  Na naplatu
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
