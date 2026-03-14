
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Cookie, Settings, ShieldCheck, BarChart3, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CookieSettings {
  essential: boolean;
  analytical: boolean;
  marketing: boolean;
}

export const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState<CookieSettings>({
    essential: true,
    analytical: true,
    marketing: false,
  });

  useEffect(() => {
    const savedConsent = localStorage.getItem('maison-cookie-consent');
    if (!savedConsent) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    } else {
      try {
        const parsed = JSON.parse(savedConsent);
        setSettings(parsed);
      } catch (e) {
        // Fallback for old simple consent
      }
    }
  }, []);

  const handleSave = (newSettings: CookieSettings) => {
    localStorage.setItem('maison-cookie-consent', JSON.stringify(newSettings));
    setSettings(newSettings);
    setIsVisible(false);
    setShowSettings(false);
  };

  const handleAcceptAll = () => {
    handleSave({ essential: true, analytical: true, marketing: true });
  };

  const toggleSetting = (key: keyof CookieSettings) => {
    if (key === 'essential') return;
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: -50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -20, scale: 0.95 }}
          className="fixed bottom-6 left-6 z-[100] w-[calc(100vw-3rem)] max-w-md"
        >
          <div className="bg-[#1C120F]/95 backdrop-blur-xl border border-maison-gold/20 p-6 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group">
            {/* Decorative flare */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-maison-gold/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-maison-gold/10 transition-all duration-500"></div>

            {!showSettings ? (
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-maison-gold/10 flex items-center justify-center text-maison-gold">
                    <Cookie size={20} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-xl text-maison-gold italic">Kolačići & Privatnost</h3>
                </div>

                <p className="text-sm text-maison-cream/70 leading-relaxed mb-6">
                  Koristimo kolačiće kako bismo osigurali najbolje iskustvo. Nastavkom prihvatate našu{' '}
                  <Link to="/cookie-policy" className="text-maison-gold hover:underline underline-offset-4">politiku kolačića</Link>.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={handleAcceptAll}
                    className="w-full sm:flex-1 bg-maison-gold text-maison-dark py-3 px-6 text-[10px] uppercase tracking-ultra font-bold hover:bg-maison-cream-bright transition-colors"
                  >
                    Prihvati sve
                  </button>
                  <button
                    onClick={() => setShowSettings(true)}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 border border-maison-gold/20 text-maison-cream/80 py-3 px-6 text-[10px] uppercase tracking-ultra font-bold hover:bg-white/5 transition-colors"
                  >
                    <Settings size={14} /> Postavke
                  </button>
                  <button
                    onClick={() => setIsVisible(false)}
                    className="absolute top-4 right-4 p-2 text-maison-cream/30 hover:text-maison-gold transition-colors"
                    aria-label="Zatvori"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-serif text-xl text-maison-gold italic">Postavke Privatnosti</h3>
                  <button onClick={() => setShowSettings(false)} className="text-maison-cream/50 hover:text-maison-gold">
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-4 mb-8">
                  <CookieOption
                    icon={<ShieldCheck size={16} />}
                    title="Neophodni"
                    description="Osnovne funkcije stranice."
                    checked={settings.essential}
                    disabled={true}
                    onChange={() => {}}
                  />
                  <CookieOption
                    icon={<BarChart3 size={16} />}
                    title="Analitički"
                    description="Anonimna analiza posjeta."
                    checked={settings.analytical}
                    onChange={() => toggleSetting('analytical')}
                  />
                  <CookieOption
                    icon={<Target size={16} />}
                    title="Marketing"
                    description="Personalizirani oglasi."
                    checked={settings.marketing}
                    onChange={() => toggleSetting('marketing')}
                  />
                </div>

                <button
                  onClick={() => handleSave(settings)}
                  className="w-full bg-maison-gold text-maison-dark py-3 text-[10px] uppercase tracking-ultra font-bold hover:bg-maison-cream-bright transition-colors"
                >
                  Spremi odabrano
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface CookieOptionProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
}

const CookieOption: React.FC<CookieOptionProps> = ({ icon, title, description, checked, disabled, onChange }) => (
  <div 
    className={`flex items-start gap-3 p-3 border border-maison-gold/10 transition-colors ${disabled ? 'opacity-80' : 'cursor-pointer hover:bg-white/5'}`}
    onClick={onChange}
  >
    <div className="text-maison-gold mt-1">{icon}</div>
    <div className="flex-1">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-maison-cream">{title}</span>
        <div className={`w-8 h-4 rounded-full relative transition-colors ${checked ? 'bg-maison-gold' : 'bg-white/10'}`}>
          <div className={`absolute top-1 w-2 h-2 rounded-full bg-maison-dark transition-all ${checked ? 'left-5' : 'left-1'}`}></div>
        </div>
      </div>
      <p className="text-xs text-maison-stone/80">{description}</p>
    </div>
  </div>
);
