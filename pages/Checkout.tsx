import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { toast } from 'sonner';
import { ArrowLeft, CreditCard, Lock } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { items, cartTotal } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    country: 'Bosna i Hercegovina'
  });

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0) {
      navigate('/');
    }
  }, [items, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const orderNumber = `MS-${Date.now()}`;
      
      // Prema CorvusPay dokumentaciji, potpis se računa nad *svim* poslanim parametrima
      // sortiranim po abecedi. Zato prvo definiramo sve parametre.
      const corvusParams = {
        order_number: orderNumber,
        amount: String(cartTotal.toFixed(2)),
        currency: 'BAM', // Ili 'EUR', 'HRK' ovisno o postavkama trgovine
        cart: items.map(i => `${i.name} x${i.quantity}`).join(', '),
        language: 'hr',
        require_complete: 'true',
        version: '1.3',
        cardholder_name: formData.firstName,
        cardholder_surname: formData.lastName,
        cardholder_email: formData.email,
        cardholder_phone: formData.phone,
        cardholder_address: formData.address,
        cardholder_city: formData.city,
        cardholder_zip_code: formData.zip,
        cardholder_country: formData.country,
      };

      // 1. Poziv Supabase Edge funkcije za kreiranje potpisa i spremanje u bazu
      const { data, error } = await supabase.functions.invoke('corvus-signature', {
        body: {
          corvusParams,
          items: items.map(item => ({ name: item.name, quantity: item.quantity, price: item.price })),
          customerInfo: formData,
          totalAmount: cartTotal
        },
      });

      if (error) {
         throw new Error('Greška pri komunikaciji sa serverom za naplatu.');
      }

      if (!data || !data.signature) {
         throw new Error('Server nije vratio ispravan potpis za uplatu.');
      }

      // Dinamičko kreiranje i slanje HTML forme za CorvusPay
      const form = document.createElement('form');
      form.method = 'POST';
      // URL za test okoliš: https://test-wallet.corvuspay.com/checkout/
      // URL za produkciju: https://wallet.corvuspay.com/checkout/
      form.action = 'https://test-wallet.corvuspay.com/checkout/';
      // Sastavljamo podatke za slanje na bazi originalnih parametara i dodajemo store_id te signature od backenda
      const fields = {
        ...corvusParams,
        store_id: data.storeId,
        signature: data.signature,
      };

      for (const [key, value] of Object.entries(fields)) {
        if (value) {
          const input = document.createElement('input');
          input.type = 'hidden';
          input.name = key;
          input.value = value.toString();
          form.appendChild(input);
        }
      }

      document.body.appendChild(form);
      form.submit();

    } catch (err: any) {
      console.error('Payment Error:', err);
      toast.error('Dogodila se greška', {
          description: err.message || 'Molimo pokušajte ponovo kasnije.'
      });
      setIsProcessing(false);
    }
  };

  if (items.length === 0) return null;

  return (
    <div className="min-h-screen bg-[#0F0A08] pt-32 pb-24 text-maison-cream">
      <div className="max-w-6xl mx-auto px-6">
        
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-maison-gold hover:text-white transition-colors text-sm font-light mb-12"
        >
          <ArrowLeft size={16} /> Nazad
        </button>

        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-maison-cream mb-12">Zaključenje narudžbe</h1>

        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Form Section */}
          <div className="flex-1">
            <h2 className="text-xl font-serif text-maison-gold mb-6 border-b border-white/10 pb-4">Podaci o dostavi</h2>
            
            <form id="checkout-form" onSubmit={handlePayment} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50">Ime</label>
                  <input required name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 text-maison-cream focus:outline-none focus:border-maison-gold transition-colors" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50">Prezime</label>
                  <input required name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 text-maison-cream focus:outline-none focus:border-maison-gold transition-colors" type="text" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50">Email adresa</label>
                  <input required name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 text-maison-cream focus:outline-none focus:border-maison-gold transition-colors" type="email" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50">Broj telefona</label>
                  <input required name="phone" value={formData.phone} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 text-maison-cream focus:outline-none focus:border-maison-gold transition-colors" type="tel" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/50">Adresa (Ulica i kućni broj)</label>
                <input required name="address" value={formData.address} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 text-maison-cream focus:outline-none focus:border-maison-gold transition-colors" type="text" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50">Grad</label>
                  <input required name="city" value={formData.city} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 text-maison-cream focus:outline-none focus:border-maison-gold transition-colors" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50">Poštanski broj</label>
                  <input required name="zip" value={formData.zip} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 text-maison-cream focus:outline-none focus:border-maison-gold transition-colors" type="text" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/50">Država</label>
                <input readOnly value="Bosna i Hercegovina" className="w-full bg-white/5 border border-white/10 p-4 text-maison-cream/50 cursor-not-allowed" type="text" />
                <p className="text-[10px] text-white/40 mt-1 italic">Trenutno dostavljamo samo na teritoriji Bosne i Hercegovine.</p>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-[400px]">
            <div className="bg-[#1C120F] border border-white/5 p-8 sticky top-32">
              <h2 className="text-xl font-serif text-maison-gold mb-8">Sažetak narudžbe</h2>
              
              <div className="space-y-6 mb-8">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between items-start">
                    <div>
                      <span className="text-maison-cream font-light text-sm block">{item.name}</span>
                      <span className="text-white/40 text-xs">Količina: {item.quantity}</span>
                    </div>
                    <span className="text-maison-cream font-serif">{item.price * item.quantity} BAM</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-6 mb-8 space-y-4">
                <div className="flex justify-between items-center text-white/60 text-sm">
                  <span>Međuzbir</span>
                  <span>{cartTotal} BAM</span>
                </div>
                <div className="flex justify-between items-center text-white/60 text-sm">
                  <span>Dostava</span>
                  <span>Besplatna</span>
                </div>
                <div className="flex justify-between items-center text-maison-cream font-serif text-xl pt-4 border-t border-white/5">
                  <span>Ukupno</span>
                  <span className="text-maison-gold italic text-2xl">{cartTotal} BAM</span>
                </div>
              </div>

              <button 
                form="checkout-form"
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-maison-gold hover:bg-white text-[#0F0A08] font-medium tracking-widest uppercase text-xs transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2 relative">
                    <span className="w-4 h-4 border-2 border-[#0F0A08]/20 border-t-[#0F0A08] rounded-full animate-spin"></span>
                    Slanje...
                  </span>
                ) : (
                  <>
                    <CreditCard size={16} /> Plati Sigurno
                  </>
                )}
              </button>

              <div className="mt-6 flex flex-col items-center gap-2 text-[10px] text-white/40 uppercase tracking-widest text-center">
                <div className="flex justify-center items-center gap-1.5 opacity-60">
                  <Lock size={12} /> Sigurno plaćanje putem CorvusPay
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
