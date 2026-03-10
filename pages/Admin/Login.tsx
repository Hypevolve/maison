import React, { useState } from 'react';
import { supabase } from '../../supabaseClient';
import { useNavigate } from 'react-router-dom';
import { Loader2, ArrowRight } from 'lucide-react';

export const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        console.log('[Login] Attempting login for:', email);

        try {
            // 1. Sign in
            const { data: { user }, error: signInError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (signInError) throw signInError;
            if (!user) throw new Error('No user returned from login');

            console.log('[Login] Sign in successful. Fetching profile for:', user.id);

            // 2. Explicitly fetch profile to ensure we have the role
            const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (profileError) {
                console.error('[Login] Profile fetch error:', profileError);
                throw profileError;
            }

            console.log('[Login] Profile:', profile);

            if (profile?.role === 'admin') {
                console.log('[Login] User is admin. Navigating...');
                setTimeout(() => {
                    navigate('/admin/content');
                }, 500);
            } else {
                throw new Error('Pristup odbijen. Potrebne su administratorske privilegije.');
            }

        } catch (err: any) {
            console.error('[Login] Error:', err);

            let errorMessage = err.message || 'Došlo je do greške prilikom prijave';

            if (errorMessage.includes('AbortError') || errorMessage.includes('signal is aborted')) {
                errorMessage = 'Konekcija je istekla. Molimo očistite predmemoriju/podatke preglednika da uklonite zastarjele Service Workers.';
            } else if (errorMessage.includes('JSON')) {
                errorMessage = 'Greška pri sinhronizaciji sa bazom podataka. Provjerite vašu mrežu.';
            }

            setError(errorMessage);
            await supabase.auth.signOut();
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-maison-dark relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-maison-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-maison-gold/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="w-full max-w-md p-8 md:p-12 relative z-10 animate-in fade-in duration-1000 slide-in-from-bottom-4">
                <div className="text-center mb-16">
                    <h1 className="font-serif text-5xl md:text-6xl text-maison-cream mb-4 tracking-tight">Maison de MS</h1>
                    <div className="flex items-center justify-center gap-3">
                        <div className="h-[1px] w-8 bg-maison-gold/30"></div>
                        <p className="text-maison-gold font-medium tracking-[0.2em] uppercase text-[10px]">Admin Portal</p>
                        <div className="h-[1px] w-8 bg-maison-gold/30"></div>
                    </div>
                </div>

                {error && (
                    <div className="mb-8 p-4 bg-red-500/10 text-red-200 text-xs tracking-wide border border-red-500/20 backdrop-blur-sm">
                        <p className="font-medium mb-1">Neuspješna prijava</p>
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-8">
                    <div className="group space-y-2">
                        <label htmlFor="email" className="block text-[10px] font-medium uppercase tracking-widest text-maison-stone group-focus-within:text-maison-gold transition-colors">Email adresa</label>
                        <input
                            id="email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-transparent border-b border-maison-stone/30 py-3 text-maison-cream font-light outline-none focus:border-maison-gold transition-all placeholder:text-maison-stone/20"
                            placeholder="name@maison.com"
                        />
                    </div>
                    <div className="group space-y-2">
                        <label htmlFor="password" className="block text-[10px] font-medium uppercase tracking-widest text-maison-stone group-focus-within:text-maison-gold transition-colors">Lozinka</label>
                        <input
                            id="password"
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-transparent border-b border-maison-stone/30 py-3 text-maison-cream font-light outline-none focus:border-maison-gold transition-all placeholder:text-maison-stone/20"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-maison-gold text-maison-dark py-4 mt-8 uppercase tracking-widest text-[11px] font-semibold hover:bg-white transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>Provjera...</span>
                            </>
                        ) : (
                            <>
                                <span>Uđi na nadzornu ploču</span>
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-16 text-center">
                    <a href="/" className="text-[10px] text-maison-stone hover:text-maison-gold transition-colors uppercase tracking-widest">
                        Povratak na web stranicu
                    </a>
                </div>
            </div>
        </div>
    );
};
