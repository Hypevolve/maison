import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Clock, Send, Phone } from 'lucide-react';

const CONTACT_INFO = [
    {
        icon: Mail,
        label: 'Email',
        value: 'info@maisonms.com',
        href: 'mailto:info@maisonms.com',
        description: 'Odgovaramo u roku od 24 sata',
    },
    {
        icon: MapPin,
        label: 'Lokacija',
        value: 'Banja Luka',
        href: 'https://maps.google.com/?q=Banja+Luka',
        description: 'Bosna i Hercegovina',
    },
    {
        icon: Clock,
        label: 'Radno Vrijeme',
        value: 'Pon — Pet',
        description: '09:00 — 17:00',
    },
];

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

export const Contact: React.FC = () => {
    const [form, setForm] = useState<FormState>(initialFormState);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
        setForm(initialFormState);

        // Reset success message after 5s
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    return (
        <div className="bg-[#0F0A08] text-maison-cream overflow-x-hidden selection:bg-maison-gold selection:text-maison-dark">

            {/* ── Hero ─────────────────────────────────────────────────── */}
            <section className="relative pt-40 pb-20 md:pt-56 md:pb-32 overflow-hidden">

                {/* Atmospheric Glow */}
                <div className="absolute top-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-maison-gold/5 rounded-full blur-[140px] pointer-events-none mix-blend-screen opacity-30"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-maison-amber/5 rounded-full blur-[100px] pointer-events-none mix-blend-screen opacity-20"></div>

                {/* Decorative vertical line */}
                <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-maison-gold/10 to-transparent hidden lg:block"></div>

                <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
                    <div className="text-center reveal-section">
                        <span className="text-maison-gold text-[10px] tracking-ultra uppercase mb-8 inline-block border border-maison-gold/20 px-8 py-3 rounded-full bg-[#1C120F]/30 backdrop-blur-sm">
                            Kontakt
                        </span>
                        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-maison-cream drop-shadow-xl tracking-tight mb-6">
                            Stupite u{' '}
                            <span className="italic text-maison-gold">Kontakt</span>
                        </h1>
                        <p className="text-maison-cream/60 font-light text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                            Svaki veliki odnos počinje razgovorom. Bilo da imate pitanje o našim proizvodima,
                            želite personalizovanu konsultaciju ili razmatrate saradnju — tu smo za vas.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── Contact Info Cards ───────────────────────────────────── */}
            <section className="relative pb-20 md:pb-32">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {CONTACT_INFO.map((item, idx) => (
                            <div
                                key={item.label}
                                className="reveal-section group"
                                style={{ animationDelay: `${idx * 0.1}s` }}
                            >
                                <div className="backdrop-blur-2xl bg-[#15100E]/90 border border-maison-gold/10 p-8 md:p-10 relative shadow-[0_20px_60px_rgba(0,0,0,0.6)] hover:border-maison-gold/30 transition-all duration-500 h-full">
                                    {/* Decorative Corners */}
                                    <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-maison-gold/40"></div>
                                    <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-maison-gold/40"></div>

                                    <div className="flex flex-col items-start gap-5">
                                        <div className="w-12 h-12 rounded-full bg-maison-gold/10 border border-maison-gold/20 flex items-center justify-center text-maison-gold group-hover:bg-maison-gold/20 transition-colors duration-500">
                                            <item.icon size={20} strokeWidth={1.5} />
                                        </div>

                                        <div>
                                            <span className="text-maison-gold text-[9px] uppercase tracking-ultra block mb-2">
                                                {item.label}
                                            </span>
                                            {item.href ? (
                                                <a
                                                    href={item.href}
                                                    target={item.href.startsWith('http') ? '_blank' : undefined}
                                                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                                    className="font-serif text-2xl md:text-3xl text-maison-cream hover:text-maison-gold transition-colors duration-300 block mb-2"
                                                >
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <span className="font-serif text-2xl md:text-3xl text-maison-cream block mb-2">
                                                    {item.value}
                                                </span>
                                            )}
                                            <p className="text-maison-cream/50 text-sm font-light">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Contact Form Section ────────────────────────────────── */}
            <section className="relative py-20 md:py-32">

                {/* Subtle center glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vw] bg-maison-gold/3 rounded-full blur-[160px] pointer-events-none mix-blend-screen opacity-40"></div>

                {/* Decorative vertical line */}
                <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-maison-gold/10 to-transparent hidden lg:block"></div>

                <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

                        {/* Left: Form Header & Details */}
                        <div className="lg:col-span-5 reveal-section">
                            <span className="text-maison-gold text-[10px] tracking-ultra uppercase mb-6 flex items-center gap-4">
                                <span className="w-8 h-[1px] bg-maison-gold/60"></span>
                                Pišite Nam
                            </span>
                            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-maison-cream leading-[1.1] mb-8">
                                Vaša Poruka{' '}
                                <span className="italic text-maison-gold block mt-2">Je Važna</span>
                            </h2>
                            <p className="text-maison-cream/60 font-light text-sm md:text-base leading-relaxed mb-10">
                                Svaku poruku čitamo pažljivo i lično. Očekujte odgovor u roku od
                                24 sata tokom radnih dana. Za hitne upite, kontaktirajte nas direktno putem emaila.
                            </p>

                            {/* Additional Contact Details */}
                            <div className="space-y-6 border-t border-maison-gold/10 pt-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-maison-gold">
                                        <Phone size={16} strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <span className="text-[10px] uppercase tracking-widest text-maison-stone block mb-1">Telefon</span>
                                        <a href="tel:+38765000000" className="text-maison-cream text-sm hover:text-maison-gold transition-colors">
                                            +387 65 000 000
                                        </a>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-maison-gold">
                                        <Mail size={16} strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <span className="text-[10px] uppercase tracking-widest text-maison-stone block mb-1">Press & Mediji</span>
                                        <a href="mailto:press@maisonms.com" className="text-maison-cream text-sm hover:text-maison-gold transition-colors">
                                            press@maisonms.com
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Glass Card Form */}
                        <div className="lg:col-span-7 reveal-section delay-200">
                            <div className="backdrop-blur-2xl bg-[#15100E]/90 border border-maison-gold/10 p-8 md:p-12 lg:p-16 relative shadow-[0_20px_60px_rgba(0,0,0,0.6)]">

                                {/* Decorative Corners */}
                                <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-maison-gold/40"></div>
                                <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-maison-gold/40"></div>

                                {isSubmitted ? (
                                    <div className="text-center py-16">
                                        <div className="w-16 h-16 rounded-full bg-maison-gold/10 border border-maison-gold/30 flex items-center justify-center mx-auto mb-6">
                                            <Send size={24} className="text-maison-gold" />
                                        </div>
                                        <h3 className="font-serif text-3xl text-maison-cream mb-4">Hvala Vam</h3>
                                        <p className="text-maison-cream/60 font-light">
                                            Vaša poruka je uspješno poslana. Javićemo vam se uskoro.
                                        </p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-8">
                                        {/* Name & Email Row */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label htmlFor="contact-name" className="text-[10px] uppercase tracking-ultra text-maison-stone block mb-3">
                                                    Ime i Prezime
                                                </label>
                                                <input
                                                    id="contact-name"
                                                    name="name"
                                                    type="text"
                                                    required
                                                    value={form.name}
                                                    onChange={handleChange}
                                                    className="w-full bg-white/5 border-b border-maison-gold/30 hover:border-maison-gold/60 focus:border-maison-gold py-4 px-4 text-sm text-maison-cream outline-none transition-all placeholder-maison-cream/30 focus:bg-white/10"
                                                    placeholder="Vaše ime"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="contact-email" className="text-[10px] uppercase tracking-ultra text-maison-stone block mb-3">
                                                    Email Adresa
                                                </label>
                                                <input
                                                    id="contact-email"
                                                    name="email"
                                                    type="email"
                                                    required
                                                    value={form.email}
                                                    onChange={handleChange}
                                                    className="w-full bg-white/5 border-b border-maison-gold/30 hover:border-maison-gold/60 focus:border-maison-gold py-4 px-4 text-sm text-maison-cream outline-none transition-all placeholder-maison-cream/30 focus:bg-white/10"
                                                    placeholder="vas@email.com"
                                                />
                                            </div>
                                        </div>

                                        {/* Phone & Subject Row */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label htmlFor="contact-phone" className="text-[10px] uppercase tracking-ultra text-maison-stone block mb-3">
                                                    Telefon <span className="text-maison-cream/30">(opcionalno)</span>
                                                </label>
                                                <input
                                                    id="contact-phone"
                                                    name="phone"
                                                    type="tel"
                                                    value={form.phone}
                                                    onChange={handleChange}
                                                    className="w-full bg-white/5 border-b border-maison-gold/30 hover:border-maison-gold/60 focus:border-maison-gold py-4 px-4 text-sm text-maison-cream outline-none transition-all placeholder-maison-cream/30 focus:bg-white/10"
                                                    placeholder="+387 XX XXX XXX"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="contact-subject" className="text-[10px] uppercase tracking-ultra text-maison-stone block mb-3">
                                                    Tema
                                                </label>
                                                <select
                                                    id="contact-subject"
                                                    name="subject"
                                                    required
                                                    value={form.subject}
                                                    onChange={handleChange}
                                                    className="w-full bg-white/5 border-b border-maison-gold/30 hover:border-maison-gold/60 focus:border-maison-gold py-4 px-4 text-sm text-maison-cream outline-none transition-all appearance-none focus:bg-white/10"
                                                    style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23E6C68B\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}
                                                >
                                                    <option value="" disabled className="bg-[#15100E] text-maison-cream/50">Odaberite temu</option>
                                                    {SUBJECT_OPTIONS.map(opt => (
                                                        <option key={opt} value={opt} className="bg-[#15100E] text-maison-cream">{opt}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        {/* Message */}
                                        <div>
                                            <label htmlFor="contact-message" className="text-[10px] uppercase tracking-ultra text-maison-stone block mb-3">
                                                Vaša Poruka
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                name="message"
                                                required
                                                rows={5}
                                                value={form.message}
                                                onChange={handleChange}
                                                className="w-full bg-white/5 border-b border-maison-gold/30 hover:border-maison-gold/60 focus:border-maison-gold py-4 px-4 text-sm text-maison-cream outline-none transition-all placeholder-maison-cream/30 focus:bg-white/10 resize-none"
                                                placeholder="Opišite vaš upit ili pitanje..."
                                            />
                                        </div>

                                        {/* Submit Button */}
                                        <div className="pt-4">
                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="group/btn relative overflow-hidden w-full py-5 bg-maison-gold hover:bg-white text-[#0F0A08] font-medium tracking-widest uppercase text-xs transition-all duration-500 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
                                            >
                                                {isSubmitting ? (
                                                    <span className="flex items-center gap-3">
                                                        <span className="w-4 h-4 border-2 border-[#0F0A08]/30 border-t-[#0F0A08] rounded-full animate-spin"></span>
                                                        Slanje...
                                                    </span>
                                                ) : (
                                                    <span className="flex items-center gap-3">
                                                        Pošaljite Poruku <Send size={16} />
                                                    </span>
                                                )}
                                            </button>
                                        </div>

                                        {/* Privacy Note */}
                                        <p className="text-[10px] text-maison-cream/30 text-center leading-relaxed">
                                            Slanjem ove poruke saglasni ste sa našom{' '}
                                            <a href="#" className="text-maison-gold/50 hover:text-maison-gold transition-colors underline underline-offset-2">
                                                Politikom Privatnosti
                                            </a>.
                                        </p>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Bottom CTA Divider ──────────────────────────────────── */}
            <div className="h-[40vh] bg-[#0F0A08] flex items-center justify-center relative z-20 border-t border-white/5">
                <Link to="/" className="group flex flex-col items-center gap-6">
                    <div className="w-[1px] h-24 bg-maison-gold/30 group-hover:h-32 transition-all duration-500"></div>
                    <span className="font-serif text-3xl md:text-5xl text-maison-cream group-hover:text-maison-gold transition-colors italic">
                        Istražite Kolekciju
                    </span>
                </Link>
            </div>

        </div>
    );
};
