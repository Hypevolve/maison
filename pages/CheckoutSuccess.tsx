import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Home, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export const CheckoutSuccess: React.FC = () => {
  const { clearCart } = useCart();
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get('order_number');

  useEffect(() => {
    // Čistimo košaricu jer je kupovina uspješna
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-sand-50 pt-24 pb-16 flex flex-col items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm text-center"
      >
        <div className="flex justify-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
          >
            <CheckCircle className="h-20 w-20 text-green-500" />
          </motion.div>
        </div>
        
        <h1 className="text-3xl font-serif text-charcoal-900 mb-4">Uspješna narudžba!</h1>
        <p className="text-charcoal-600 mb-6">
          Zahvaljujemo na kupovini. Vaša transakcija je uspješno provedena i vaša narudžba je u obradi.
        </p>
        
        {orderNumber && (
          <div className="bg-sand-50 p-4 rounded-xl mb-8 border border-sand-200">
            <p className="text-sm text-charcoal-500 uppercase tracking-widest mb-1">Broj narudžbe</p>
            <p className="font-mono text-lg font-medium text-charcoal-900">{orderNumber}</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/" 
            className="w-full sm:w-auto px-6 py-3 border border-charcoal-200 text-charcoal-900 rounded-lg hover:bg-sand-100 flex items-center justify-center font-medium transition-colors"
          >
            <Home className="mr-2 h-4 w-4" />
            Naslovnica
          </Link>
          <Link 
            to="/#products" 
            className="w-full sm:w-auto bg-charcoal-900 text-white px-6 py-3 rounded-lg hover:bg-charcoal-800 flex items-center justify-center font-medium transition-colors"
          >
            <ShoppingBag className="mr-2 h-4 w-4" />
            Nastavi kupovinu
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
