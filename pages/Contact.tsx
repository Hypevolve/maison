import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Clock, Send, Phone, ArrowUpRight, ArrowRight, Sparkles, ShieldCheck, Users } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { toast } from 'sonner';
import { Seo } from '../components/Seo';

/* ─────────────────── Data ─────────────────── */

const SUBJECT_OPTIONS = [
    'Narudžba Proizvoda',
    'Konsultacije za Njegu',
    'Saradnja & Partnerstvo',
    'Veleprodaja',
    'Mediji & Press',
    'Ostalo',
];

interface FormState {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

const initialFormState: FormState = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
};

const FAQ_ITEMS = [
    {
        q: 'Koliko čekam na odgovor?',
        a: 'Na svaki upit odgovaramo u roku od 24 sata tokom radnih dana. Za hitne konsultacije, pozovite nas telefonom.',
    },
    {
        q: 'Nudite li personalizovane konsultacije?',
        a: 'Da. Naši stručnjaci nude besplatne konsultacije za njegu kože i kose — online ili u našem showroomu u Banjoj Luci.',
    },
    {
        q: 'Kako mogu postati distributer?',
        a: 'Za veleprodajne uslove i partnerstva, izaberite temu "Veleprodaja" u formularu ili nas kontaktirajte na shop@maisondems.com.',
    },
];

/* ─────────────────── Component ────────────────── */

export const Contact: React.FC = () => {
    const [form, setForm] = useState<FormState>(initialFormState);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            const { error } = await supabase
                .from('contact_messages')
                .insert([
                    {
                        name: form.name,
                        email: form.email,
                        phone: form.phone || null,
                        subject: form.subject,
                        message: form.message,
                    }
                ]);

            if (error) throw error;

            setIsSubmitted(true);
            setForm(initialFormState);
            toast.success('Poruka je uspješno poslana');
            setTimeout(() => setIsSubmitted(false), 5000);
        } catch (error: any) {
            console.error('Error submitting form:', error);
            toast.error('Došlo je do greške prilikom slanja poruke. Molimo pokušajte ponovo.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0F0A08] text-maison-cream selection:bg-maison-gold selection:text-maison-dark">
            <Seo
                title="Kontakt | Maison de MS"
                description="Kontaktirajte Maison de MS — upiti, narudžbe i partnerstva."
                path="/contact"
            />

            {/* ══════════════════════════════════════════════════════════
             HERO — Typography-driven, Journal-style
             ══════════════════════════════════════════════════════════ */}
            <section className="relative pt-40 md:pt-48 pb-20 md:pb-32 px-6 md:px-12 lg:px-20 max-w-[1600px] mx-auto">

                {/* Background Glow */}
                <div className="absolute top-0 right-[-200px] w-[600px] h-[600px] bg-maison-gold/5 rounded-full blur-[150px] pointer-events-none"></div>
                <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-maison-gold/3 rounded-full blur-[120px] pointer-events-none"></div>

                {/* Top Badge */}
                <div className={`mb-8 flex items-center gap-3 transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="w-8 h-[1px] bg-maison-gold/50"></div>
                    <span className="text-maison-gold text-[10px] tracking-[0.3em] uppercase font-medium">Kontakt • Maison de MS</span>
                </div>

                {/* Main Title — 2-column grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end">
                    <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <h1 className="font-serif">
                            <span className="block text-5xl md:text-7xl lg:text-8xl font-light italic text-maison-cream/90 mb-2">Stupite u</span>
                            <span className="block text-6xl md:text-8xl lg:text-9xl font-medium text-maison-cream tracking-tight">Kontakt.</span>
                        </h1>
                    </div>

                    <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        {/* Sidebar Label */}
                        <div className="flex justify-end mb-4">
                            <div className="text-right">
                                <span className="block text-maison-cream/80 text-sm font-medium">Lični Pristup</span>
                                <span className="block text-maison-stone text-xs">Banja Luka, BiH</span>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-maison-cream/70 text-base md:text-lg font-light leading-relaxed max-w-xl lg:ml-auto">
                            Iza svakog proizvoda stoji posvećen tim koji sluša, savjetuje i razumije.
                            Bilo da tražite personalizovanu konsultaciju, partnerstvo ili jednostavno želite
                            razgovarati — ovdje smo za vas.
                        </p>
                    </div>
                </div>

                {/* Decorative bottom line */}
                <div className={`mt-16 md:mt-24 h-[1px] bg-gradient-to-r from-maison-gold/30 via-maison-gold/10 to-transparent transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}></div>
            </section>


            {/* ══════════════════════════════════════════════════════════
             VALUE STRIP — 3 pillars (Why contact us)
             ══════════════════════════════════════════════════════════ */}
            <section className="px-6 md:px-12 lg:px-20 max-w-[1600px] mx-auto pb-20 md:pb-32">
                <div className={`grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 transition-all duration-1000 delay-[800ms] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-maison-gold/5 border border-maison-gold/15 flex items-center justify-center text-maison-gold shrink-0 mt-0.5">
                            <Sparkles size={16} strokeWidth={1.5} />
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-maison-cream mb-1">Personalizovane Konsultacije</h3>
                            <p className="text-maison-cream/50 text-xs font-light leading-relaxed">Besplatan savjet naših stručnjaka za njegu prilagođenu vašem tipu kože i kose.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-maison-gold/5 border border-maison-gold/15 flex items-center justify-center text-maison-gold shrink-0 mt-0.5">
                            <ShieldCheck size={16} strokeWidth={1.5} />
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-maison-cream mb-1">Garancija Kvaliteta</h3>
                            <p className="text-maison-cream/50 text-xs font-light leading-relaxed">Svaki proizvod dolazi s garancijom autentičnosti i mogućnošću povrata u roku od 14 dana.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-maison-gold/5 border border-maison-gold/15 flex items-center justify-center text-maison-gold shrink-0 mt-0.5">
                            <Users size={16} strokeWidth={1.5} />
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-maison-cream mb-1">B2B & Partnerstva</h3>
                            <p className="text-maison-cream/50 text-xs font-light leading-relaxed">Otvoreni za saradnju s hotelima, salonima i butik trgovinama širom regije.</p>
                        </div>
                    </div>
                </div>
            </section>


            {/* ══════════════════════════════════════════════════════════
             CONTACT INFO — Strict 3-column grid
             ══════════════════════════════════════════════════════════ */}
            <section className="relative py-24 md:py-40 overflow-hidden">

                {/* Atmospheric glow */}
                <div className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-maison-gold/3 rounded-full blur-[140px] pointer-events-none"></div>

                <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">

                    {/* Section Label + Intro */}
                    <div className="mb-20 md:mb-28">
                        <div className="flex items-center gap-6 mb-8">
                            <span className="w-16 md:w-24 h-[1px] bg-maison-gold/40"></span>
                            <span className="text-maison-gold text-[10px] tracking-[0.4em] uppercase font-medium">Informacije</span>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <h2 className="font-serif text-3xl md:text-4xl text-maison-cream leading-snug">
                                Dostupni smo za sve vaše upite — od osobne njege do poslovne saradnje.
                            </h2>
                            <p className="text-maison-cream/50 font-light text-sm md:text-base leading-relaxed lg:pt-2">
                                Maison de MS vjeruje u lični pristup. Svaki upit tretiramo s pažnjom i diskrecijom,
                                bilo da se radi o izboru idealnog proizvoda, veleprodajnim uslovima ili medijskoj saradnji.
                                Naš tim odgovara na sve poruke u roku od 24 sata.
                            </p>
                        </div>
                    </div>

                    {/* Info Grid — uniform 3-column, strict baseline */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-y-16 md:gap-x-12">

                        {/* Email */}
                        <div className="group">
                            <div className="border-t border-maison-gold/20 pt-8 group-hover:border-maison-gold/60 transition-colors duration-500">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-full bg-maison-gold/5 border border-maison-gold/15 flex items-center justify-center text-maison-gold">
                                        <Mail size={16} strokeWidth={1.5} />
                                    </div>
                                    <span className="text-[9px] uppercase tracking-[0.3em] text-maison-stone">Email</span>
                                </div>
                                <a
                                    href="mailto:contact@maisondems.com"
                                    className="font-serif text-2xl md:text-3xl text-maison-cream hover:text-maison-gold transition-colors duration-300 block leading-snug"
                                >
                                    contact@maisondems.com
                                </a>
                                <p className="text-maison-cream/40 text-xs font-light mt-4 leading-relaxed">
                                    Za narudžbe, konsultacije i generalne upite.
                                    Odgovaramo u roku od 24 sata.
                                </p>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="group">
                            <div className="border-t border-maison-gold/20 pt-8 group-hover:border-maison-gold/60 transition-colors duration-500">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-full bg-maison-gold/5 border border-maison-gold/15 flex items-center justify-center text-maison-gold">
                                        <MapPin size={16} strokeWidth={1.5} />
                                    </div>
                                    <span className="text-[9px] uppercase tracking-[0.3em] text-maison-stone">Lokacija</span>
                                </div>
                                <span className="font-serif text-2xl md:text-3xl text-maison-cream block leading-snug">
                                    Banja Luka
                                </span>
                                <p className="text-maison-cream/40 text-xs font-light mt-4 leading-relaxed">
                                    Bosna i Hercegovina. Koncipirano u srcu grada,
                                    stvoreno za istančane poznavaoce širom svijeta.
                                </p>
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="group">
                            <div className="border-t border-maison-gold/20 pt-8 group-hover:border-maison-gold/60 transition-colors duration-500">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-full bg-maison-gold/5 border border-maison-gold/15 flex items-center justify-center text-maison-gold">
                                        <Clock size={16} strokeWidth={1.5} />
                                    </div>
                                    <span className="text-[9px] uppercase tracking-[0.3em] text-maison-stone">Radno Vrijeme</span>
                                </div>
                                <span className="font-serif text-2xl md:text-3xl text-maison-cream block leading-snug">
                                    Pon — Pet
                                </span>
                                <p className="text-maison-cream/40 text-xs font-light mt-4 leading-relaxed">
                                    09:00 — 17:00. Online narudžbe
                                    primamo 24/7 putem naše web stranice.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Supplementary contacts — 2-column strip */}
                    <div className="mt-20 md:mt-28 pt-12 border-t border-white/5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
                            <div>
                                <span className="text-[9px] uppercase tracking-[0.3em] text-maison-stone block mb-3">Veleprodaja & B2B</span>
                                <a href="mailto:shop@maisondems.com" className="text-maison-cream text-sm hover:text-maison-gold transition-colors duration-300">
                                    shop@maisondems.com
                                </a>
                                <p className="text-maison-cream/30 text-xs font-light mt-2 leading-relaxed max-w-sm">
                                    Za hotele, salone ljepote, spa centre i butik trgovine. Zatražite katalog i veleprodajne uslove.
                                </p>
                            </div>
                            <div>
                                <span className="text-[9px] uppercase tracking-[0.3em] text-maison-stone block mb-3">Press & Mediji</span>
                                <a href="mailto:marketing@maisondems.com" className="text-maison-cream text-sm hover:text-maison-gold transition-colors duration-300">
                                    marketing@maisondems.com
                                </a>
                                <p className="text-maison-cream/30 text-xs font-light mt-2 leading-relaxed max-w-sm">
                                    Za medijske upite, intervjue i press materijale. Press kit dostupan na zahtjev.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* ══════════════════════════════════════════════════════════
             FORM SECTION — Strict 12-column editorial split
             ══════════════════════════════════════════════════════════ */}
            <section id="form" className="relative py-24 md:py-40 overflow-hidden scroll-mt-24">

                {/* Subtle atmospheric orbs */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[60vw] bg-maison-gold/[0.02] rounded-full blur-[200px] pointer-events-none"></div>

                <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">

                    {/* Section Label — same position as Info label */}
                    <div className="mb-20 md:mb-28">
                        <div className="flex items-center gap-6">
                            <span className="w-16 md:w-24 h-[1px] bg-maison-gold/40"></span>
                            <span className="text-maison-gold text-[10px] tracking-[0.4em] uppercase font-medium">Pišite Nam</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">

                        {/* ── Left Column: Editorial text (4 cols) ── */}
                        <div className="lg:col-span-4">

                            <h2 className="font-serif text-5xl md:text-6xl text-maison-cream leading-[0.9] tracking-tight mb-8">
                                Vaša
                                <br />
                                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-maison-gold to-[#FFF0D4]">Poruka</span>
                            </h2>

                            <div className="space-y-4 mb-12">
                                <p className="text-maison-cream/50 font-light text-sm leading-relaxed max-w-sm">
                                    Svaku poruku čitamo pažljivo i lično. Bez automatskih odgovora — vaš upit
                                    dobija pažnju koju zaslužuje.
                                </p>
                                <p className="text-maison-cream/40 font-light text-sm leading-relaxed max-w-sm">
                                    Tražite savjet za njegu? Interesuje vas saradnja? Ili jednostavno imate pitanje
                                    o našim proizvodima? Popunite formular i javićemo vam se u roku od jednog radnog dana.
                                </p>
                            </div>

                            {/* Additional Contact Details */}
                            <div className="space-y-6 border-t border-white/5 pt-8 mb-12">
                                <a href="tel:+38761804507" className="group flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-maison-gold/5 border border-maison-gold/15 flex items-center justify-center text-maison-gold shrink-0 group-hover:border-maison-gold/40 transition-colors duration-500">
                                        <Phone size={15} strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <span className="text-[9px] uppercase tracking-[0.3em] text-maison-stone block mb-1">Telefon</span>
                                        <span className="text-maison-cream text-sm group-hover:text-maison-gold transition-colors duration-300">+387 61 804 507</span>
                                    </div>
                                </a>
                                <a href="mailto:contact@maisondems.com" className="group flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-maison-gold/5 border border-maison-gold/15 flex items-center justify-center text-maison-gold shrink-0 group-hover:border-maison-gold/40 transition-colors duration-500">
                                        <Mail size={15} strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <span className="text-[9px] uppercase tracking-[0.3em] text-maison-stone block mb-1">Email</span>
                                        <span className="text-maison-cream text-sm group-hover:text-maison-gold transition-colors duration-300">contact@maisondems.com</span>
                                    </div>
                                </a>
                            </div>

                            {/* FAQ Block */}
                            <div className="hidden lg:block">
                                <h3 className="text-[9px] uppercase tracking-[0.3em] text-maison-gold mb-6">Česta Pitanja</h3>
                                <div className="space-y-6">
                                    {FAQ_ITEMS.map((item, i) => (
                                        <div key={i} className="border-l border-maison-gold/15 pl-4">
                                            <p className="text-maison-cream/70 text-xs font-medium mb-1">{item.q}</p>
                                            <p className="text-maison-cream/35 text-xs font-light leading-relaxed">{item.a}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ── Right Column: Glass-card Form (8 cols) ── */}
                        <div className="lg:col-span-8">
                            <div className="relative">

                                {/* Outer glow behind card */}
                                <div className="absolute -inset-px bg-gradient-to-b from-maison-gold/10 via-transparent to-maison-gold/5 blur-sm pointer-events-none"></div>

                                {/* Form Card */}
                                <div className="relative backdrop-blur-2xl bg-[#15100E]/90 border border-white/[0.06] p-8 md:p-12 shadow-[0_40px_80px_rgba(0,0,0,0.5)]">

                                    {/* Decorative Corners */}
                                    <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-maison-gold/30"></div>
                                    <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-maison-gold/30"></div>
                                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-maison-gold/30"></div>
                                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-maison-gold/30"></div>

                                    {isSubmitted ? (
                                        <div className="text-center py-20">
                                            <div className="w-20 h-20 rounded-full bg-maison-gold/10 border border-maison-gold/30 flex items-center justify-center mx-auto mb-8">
                                                <Send size={28} className="text-maison-gold" />
                                            </div>
                                            <h3 className="font-serif text-4xl text-maison-cream mb-4 italic">Hvala Vam</h3>
                                            <p className="text-maison-cream/50 font-light text-sm max-w-xs mx-auto">
                                                Vaša poruka je uspješno poslana. Javićemo vam se u roku od jednog radnog dana.
                                            </p>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-8">
                                            {/* Form heading */}
                                            <div className="mb-4">
                                                <h3 className="font-serif text-xl text-maison-cream mb-2">Pošaljite nam poruku</h3>
                                                <p className="text-maison-cream/30 text-xs font-light">Sva polja označena su obavezna osim ako nije naznačeno drugačije.</p>
                                            </div>

                                            {/* Name & Email — strict 2-column */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                                                <div>
                                                    <label htmlFor="contact-name" className="text-[9px] uppercase tracking-[0.3em] text-maison-stone block mb-4">
                                                        Ime i Prezime
                                                    </label>
                                                    <input
                                                        id="contact-name"
                                                        name="name"
                                                        type="text"
                                                        required
                                                        value={form.name}
                                                        onChange={handleChange}
                                                        className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-maison-gold/60 py-3 text-sm text-maison-cream outline-none transition-all duration-500 placeholder-maison-cream/20"
                                                        placeholder="Vaše ime"
                                                    />
                                                </div>
                                                <div>
                                                    <label htmlFor="contact-email" className="text-[9px] uppercase tracking-[0.3em] text-maison-stone block mb-4">
                                                        Email Adresa
                                                    </label>
                                                    <input
                                                        id="contact-email"
                                                        name="email"
                                                        type="email"
                                                        required
                                                        value={form.email}
                                                        onChange={handleChange}
                                                        className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-maison-gold/60 py-3 text-sm text-maison-cream outline-none transition-all duration-500 placeholder-maison-cream/20"
                                                        placeholder="vas@email.com"
                                                    />
                                                </div>
                                            </div>

                                            {/* Phone & Subject — strict 2-column */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                                                <div>
                                                    <label htmlFor="contact-phone" className="text-[9px] uppercase tracking-[0.3em] text-maison-stone block mb-4">
                                                        Telefon <span className="text-maison-cream/20">(opcionalno)</span>
                                                    </label>
                                                    <input
                                                        id="contact-phone"
                                                        name="phone"
                                                        type="tel"
                                                        value={form.phone}
                                                        onChange={handleChange}
                                                        className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-maison-gold/60 py-3 text-sm text-maison-cream outline-none transition-all duration-500 placeholder-maison-cream/20"
                                                        placeholder="+387 XX XXX XXX"
                                                    />
                                                </div>
                                                <div>
                                                    <label htmlFor="contact-subject" className="text-[9px] uppercase tracking-[0.3em] text-maison-stone block mb-4">
                                                        Tema
                                                    </label>
                                                    <select
                                                        id="contact-subject"
                                                        name="subject"
                                                        required
                                                        value={form.subject}
                                                        onChange={handleChange}
                                                        className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-maison-gold/60 py-3 text-sm text-maison-cream outline-none transition-all duration-500 appearance-none cursor-pointer"
                                                        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23E6C68B\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 4px center' }}
                                                    >
                                                        <option value="" disabled className="bg-[#15100E] text-maison-cream/50">Odaberite temu</option>
                                                        {SUBJECT_OPTIONS.map(opt => (
                                                            <option key={opt} value={opt} className="bg-[#15100E] text-maison-cream">{opt}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>

                                            {/* Message — full width */}
                                            <div>
                                                <label htmlFor="contact-message" className="text-[9px] uppercase tracking-[0.3em] text-maison-stone block mb-4">
                                                    Vaša Poruka
                                                </label>
                                                <textarea
                                                    id="contact-message"
                                                    name="message"
                                                    required
                                                    rows={5}
                                                    value={form.message}
                                                    onChange={handleChange}
                                                    className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-maison-gold/60 py-3 text-sm text-maison-cream outline-none transition-all duration-500 placeholder-maison-cream/20 resize-none"
                                                    placeholder="Opišite vaš upit ili pitanje..."
                                                />
                                            </div>

                                            {/* Submit */}
                                            <div className="pt-4">
                                                <button
                                                    type="submit"
                                                    disabled={isSubmitting}
                                                    className="group/btn relative overflow-hidden w-full py-5 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    {/* Button background */}
                                                    <div className="absolute inset-0 border border-maison-gold/40 bg-maison-gold/5 group-hover/btn:bg-maison-gold group-hover/btn:border-maison-gold transition-all duration-500"></div>

                                                    {isSubmitting ? (
                                                        <span className="relative z-10 flex items-center justify-center gap-3 text-maison-gold group-hover/btn:text-[#0F0A08]">
                                                            <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin"></span>
                                                            <span className="text-[11px] uppercase tracking-[0.2em]">Slanje...</span>
                                                        </span>
                                                    ) : (
                                                        <span className="relative z-10 flex items-center justify-center gap-3 text-maison-gold group-hover/btn:text-[#0F0A08] transition-colors duration-500">
                                                            <span className="text-[11px] uppercase tracking-[0.2em] font-medium">Pošaljite Poruku</span>
                                                            <ArrowUpRight size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
                                                        </span>
                                                    )}
                                                </button>
                                            </div>

                                            {/* Privacy */}
                                            <p className="text-[9px] text-maison-cream/25 text-center tracking-wider leading-relaxed">
                                                Slanjem ove poruke saglasni ste sa našom{' '}
                                                <a href="#" className="text-maison-gold/40 hover:text-maison-gold transition-colors underline underline-offset-2">
                                                    Politikom Privatnosti
                                                </a>.
                                            </p>
                                        </form>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mobile FAQ — shown below form on small screens */}
                    <div className="lg:hidden mt-16 pt-12 border-t border-white/5">
                        <h3 className="text-[9px] uppercase tracking-[0.3em] text-maison-gold mb-6">Česta Pitanja</h3>
                        <div className="space-y-6">
                            {FAQ_ITEMS.map((item, i) => (
                                <div key={i} className="border-l border-maison-gold/15 pl-4">
                                    <p className="text-maison-cream/70 text-xs font-medium mb-1">{item.q}</p>
                                    <p className="text-maison-cream/35 text-xs font-light leading-relaxed">{item.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>


            {/* ══════════════════════════════════════════════════════════
             BOTTOM CTA DIVIDER — Matching About page pattern
             ══════════════════════════════════════════════════════════ */}
            <div className="h-[40vh] bg-[#0F0A08] flex items-center justify-center relative z-20 border-t border-white/5">
                <Link to="/#collection" className="group flex flex-col items-center gap-6">
                    <p className="text-maison-cream/25 text-[10px] uppercase tracking-[0.3em]">Otkrijte našu kolekciju</p>
                    <div className="w-[1px] h-16 bg-maison-gold/30 group-hover:h-24 transition-all duration-500"></div>
                    <span className="font-serif text-3xl md:text-5xl text-maison-cream group-hover:text-maison-gold transition-colors italic">
                        Istražite Kolekciju
                    </span>
                    <ArrowRight size={20} className="text-maison-gold/40 group-hover:text-maison-gold group-hover:translate-x-1 transition-all duration-300" />
                </Link>
            </div>

        </div>
    );
};
