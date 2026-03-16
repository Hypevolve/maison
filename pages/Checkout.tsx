import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { toast } from 'sonner';
import { ArrowLeft, CreditCard, Lock } from 'lucide-react';
import { Seo } from '../components/Seo';
import { trackEvent } from '../lib/analytics';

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
    } else {
      trackEvent('begin_checkout', { items: items.length, value: Number(cartTotal.toFixed(2)), currency: 'BAM' });
    }
  }, [items, navigate, cartTotal]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent('checkout_submit', { value: Number(cartTotal.toFixed(2)), currency: 'BAM' });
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
    <div className="min-h-screen bg-maison-dark pt-32 pb-24 text-maison-cream selection:bg-maison-gold selection:text-maison-dark">
      <Seo
        title="Checkout | Maison de MS"
        description="Sigurno zaključenje narudžbe — Maison de MS."
        path="/checkout"
      />

      {/* Atmospheric glow */}
      <div className="fixed top-0 right-0 w-[50vw] h-[50vw] bg-maison-gold/3 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-maison-gold hover:text-maison-cream transition-colors text-xs uppercase tracking-ultra font-medium mb-12"
        >
          <ArrowLeft size={14} /> Nazad
        </button>

        {/* Page heading */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-[1px] bg-maison-gold/40" />
            <span className="text-maison-gold text-[10px] uppercase tracking-section font-medium">Završetak kupovine</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-maison-cream font-light italic">Zaključenje narudžbe</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 items-start">

          {/* ── Form Section ── */}
          <div className="flex-1">
            <h2 className="text-[9px] uppercase tracking-section text-maison-gold mb-8 pb-4 border-b border-maison-gold/15">
              Podaci o dostavi
            </h2>

            <form id="checkout-form" onSubmit={handlePayment} className="space-y-8">
              {/* Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                <div>
                  <label className="text-[9px] uppercase tracking-section text-maison-stone block mb-4">Ime</label>
                  <input
                    required
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    type="text"
                    placeholder="Vaše ime"
                    className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-maison-gold/60 py-3 text-sm text-maison-cream outline-none transition-all duration-500 placeholder-maison-cream/20"
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-section text-maison-stone block mb-4">Prezime</label>
                  <input
                    required
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    type="text"
                    placeholder="Vaše prezime"
                    className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-maison-gold/60 py-3 text-sm text-maison-cream outline-none transition-all duration-500 placeholder-maison-cream/20"
                  />
                </div>
              </div>

              {/* Contact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                <div>
                  <label className="text-[9px] uppercase tracking-section text-maison-stone block mb-4">Email adresa</label>
                  <input
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    type="email"
                    placeholder="vas@email.com"
                    className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-maison-gold/60 py-3 text-sm text-maison-cream outline-none transition-all duration-500 placeholder-maison-cream/20"
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-section text-maison-stone block mb-4">Broj telefona</label>
                  <input
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    type="tel"
                    placeholder="+387 XX XXX XXX"
                    className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-maison-gold/60 py-3 text-sm text-maison-cream outline-none transition-all duration-500 placeholder-maison-cream/20"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="text-[9px] uppercase tracking-section text-maison-stone block mb-4">Adresa (Ulica i kućni broj)</label>
                <input
                  required
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  type="text"
                  placeholder="Npr. Ulica bb, br. 1"
                  className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-maison-gold/60 py-3 text-sm text-maison-cream outline-none transition-all duration-500 placeholder-maison-cream/20"
                />
              </div>

              {/* City + ZIP */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                <div>
                  <label className="text-[9px] uppercase tracking-section text-maison-stone block mb-4">Grad</label>
                  <input
                    required
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    type="text"
                    placeholder="Vaš grad"
                    className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-maison-gold/60 py-3 text-sm text-maison-cream outline-none transition-all duration-500 placeholder-maison-cream/20"
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-section text-maison-stone block mb-4">Poštanski broj</label>
                  <input
                    required
                    name="zip"
                    value={formData.zip}
                    onChange={handleInputChange}
                    type="text"
                    placeholder="78000"
                    className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-maison-gold/60 py-3 text-sm text-maison-cream outline-none transition-all duration-500 placeholder-maison-cream/20"
                  />
                </div>
              </div>

              {/* Country (read-only) */}
              <div>
                <label className="text-[9px] uppercase tracking-section text-maison-stone block mb-4">
                  Država <span className="text-maison-cream/20 normal-case">(dostava samo u BiH)</span>
                </label>
                <input
                  readOnly
                  value="Bosna i Hercegovina"
                  type="text"
                  className="w-full bg-transparent border-b border-white/5 py-3 text-sm text-maison-cream/40 cursor-not-allowed outline-none"
                />
              </div>
            </form>
          </div>

          {/* ── Order Summary ── */}
          <div className="w-full lg:w-[420px] flex-shrink-0">
            <div className="bg-maison-charcoal border border-white/5 p-8 sticky top-32 relative">
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-maison-gold/30" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-maison-gold/30" />

              <h2 className="text-[9px] uppercase tracking-section text-maison-gold mb-8 pb-4 border-b border-maison-gold/15">
                Sažetak narudžbe
              </h2>

              <div className="space-y-5 mb-8">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between items-start gap-4">
                    <div className="min-w-0">
                      <span className="text-maison-cream font-light text-sm block truncate">{item.name}</span>
                      <span className="text-white/40 text-xs">Količina: {item.quantity}</span>
                    </div>
                    <span className="text-maison-cream font-serif flex-shrink-0">{item.price * item.quantity} KM</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-6 mb-8 space-y-4">
                <div className="flex justify-between items-center text-maison-cream/50 text-sm font-light">
                  <span>Međuzbir</span>
                  <span>{cartTotal} KM</span>
                </div>
                <div className="flex justify-between items-center text-maison-cream/50 text-sm font-light">
                  <span>Dostava</span>
                  <span>Besplatna</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-white/5">
                  <span className="text-maison-cream font-light text-sm">Ukupno</span>
                  <span className="text-maison-gold font-serif italic text-2xl">{cartTotal} KM</span>
                </div>
              </div>

              <button
                form="checkout-form"
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-maison-gold hover:bg-white text-maison-dark font-medium tracking-widest uppercase text-xs transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-maison-dark/20 border-t-maison-dark rounded-full animate-spin" />
                    Slanje...
                  </span>
                ) : (
                  <>
                    <CreditCard size={16} /> Plati Sigurno
                  </>
                )}
              </button>

              <div className="mt-5 flex items-center justify-center gap-1.5 text-[10px] text-white/30 uppercase tracking-widest">
                <Lock size={11} /> Sigurno plaćanje putem CorvusPay
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
