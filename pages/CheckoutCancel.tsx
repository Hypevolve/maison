import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { XCircle, ArrowLeft, RefreshCcw } from 'lucide-react';


export const CheckoutCancel: React.FC = () => {
  return (
    <div className="min-h-screen bg-sand-50 pt-24 pb-16 flex flex-col items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-sand-200 text-center"
      >
        <div className="flex justify-center mb-6">
          <XCircle className="h-20 w-20 text-red-500 opacity-90" />
        </div>
        
        <h1 className="text-3xl font-serif text-charcoal-900 mb-4">Plaćanje nije uspjelo</h1>
        <p className="text-charcoal-600 mb-8">
          Proces plaćanja je prekinut ili je došlo do pogreške. Vaša kartica nije terećena, a vaša narudžba ostaje spremljena u košarici.
        </p>

        <div className="flex flex-col space-y-3">
          <Link 
            to="/checkout" 
            className="w-full bg-charcoal-900 text-white px-6 py-3 rounded-lg hover:bg-charcoal-800 flex items-center justify-center font-medium transition-colors"
          >
            <RefreshCcw className="mr-2 h-4 w-4" />
            Pokušajte ponovno
          </Link>
          <Link 
            to="/" 
            className="w-full px-6 py-3 border border-charcoal-200 text-charcoal-900 rounded-lg hover:bg-sand-100 flex items-center justify-center font-medium transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Povratak na naslovnicu
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
