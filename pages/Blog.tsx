import { useEffect, useState } from 'react';
import { supabase } from '@/supabaseClient';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { bs } from 'date-fns/locale';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';

interface Post {
    id: string;
    title: string;
    slug: string;
    image_url: string;
    published_at: string;
    body: string;
}

// Helper to strip HTML and get excerpt (regex-based to avoid DOM blocking)
const getExcerpt = (html: string, limit: number = 150): string => {
    const text = html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    if (text.length <= limit) return text;
    return text.substring(0, limit) + "...";
};

// Estimate read time (regex-based to avoid DOM blocking)
const getReadTime = (html: string): string => {
    const text = html.replace(/<[^>]*>/g, '');
    const words = text.split(/\s+/).filter(Boolean).length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} MIN ČITANJA`;
};

export const Blog = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Trigger entrace animation after mount
        const timer = setTimeout(() => setIsVisible(true), 100);

        const fetchPosts = async () => {
            console.log('[Blog] Fetching posts...');

            try {
                // Create a promise that rejects after 5 seconds
                const timeoutPromise = new Promise((_, reject) => {
                    setTimeout(() => reject(new Error('Connection Timeout - Database might be unreachable or RLS policies are blocking access.')), 5000);
                });

                // Race the fetch against the timeout
                const { data, error } = await Promise.race([
                    supabase
                        .from('content')
                        .select('*')
                        .eq('is_published', true)
                        .order('published_at', { ascending: false }),
                    timeoutPromise
                ]) as any;

                if (error) {
                    console.error('Error fetching posts:', error);
                    setErrorMsg(error.message);
                } else {
                    console.log('[Blog] Got posts:', data?.length);
                    setPosts(data || []);
                }
            } catch (err: any) {
                console.error('[Blog] Fetch Exception:', err);
                setErrorMsg(err.message || 'Unknown error occurred');
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-maison-dark flex justify-center items-center">
                <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-maison-gold/10 rounded-full blur-[100px] animate-pulse"></div>
                <div className="text-maison-gold font-serif italic text-2xl relative z-10 animate-pulse">Journal...</div>
            </div>
        );
    }

    if (errorMsg) {
        return (
            <div className="min-h-screen bg-maison-dark flex flex-col justify-center items-center text-center px-6">
            <h2 className="text-2xl text-maison-amber mb-4 font-serif">Greška pri učitavanju</h2>
            <pre className="text-maison-amber/60 text-sm">{errorMsg}</pre>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-maison-dark text-maison-cream">
            <Seo
                title="Journal | Maison de MS"
                description="Maison de MS Journal — priče o ritualu, njezi i luksuznoj ljepoti."
                path="/journal"
                type="article"
            />

            {/* ===== HERO SECTION ===== */}
            <section className="relative pt-40 md:pt-48 pb-20 md:pb-32 px-6 md:px-12 lg:px-20 max-w-[1600px] mx-auto">

                {/* Background Glow */}
                <div className="absolute top-0 left-[-200px] w-[600px] h-[600px] bg-maison-gold/5 rounded-full blur-[150px] pointer-events-none"></div>

                {/* Top Badge */}
                <div className={`mb-8 flex items-center gap-3 transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="w-8 h-[1px] bg-maison-gold/50"></div>
                    <span className="text-maison-gold text-[10px] tracking-[0.3em] uppercase font-medium">Budite u toku s događanjima</span>
                </div>

                {/* Main Title */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end">
                    <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <h1 className="font-serif">
                            <span className="block text-5xl md:text-7xl lg:text-8xl font-light italic text-maison-cream/90 mb-2">The</span>
                            <span className="block text-6xl md:text-8xl lg:text-9xl font-medium text-maison-cream tracking-tight">Journal.</span>
                        </h1>
                    </div>

                    <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        {/* Sidebar Label */}
                        <div className="flex justify-end mb-4">
                            <div className="text-right">
                                <span className="block text-maison-cream/80 text-sm font-medium">Ljepota & Rituali</span>
                                <span className="block text-maison-stone text-xs">Maison de MS</span>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-maison-cream/70 text-base md:text-lg font-light leading-relaxed max-w-xl lg:ml-auto">
                            Otkrijte tajne njege kože, moć prirodnih sastojaka i rituale koji transformiraju.
                            Ovdje istražujemo znanost i umjetnost istinske ljepote.
                        </p>
                    </div>
                </div>
            </section>

            {/* ===== ARTICLES GRID ===== */}
            <section className="pb-32 px-6 md:px-12 lg:px-20 max-w-[1600px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-20 md:gap-y-32">
                    {posts.map((post) => (
                        <article
                            key={post.id}
                            className={`group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                        >
                            {/* Image */}
                            <Link to={`/journal/${post.slug}`} className="block overflow-hidden mb-8">
                                <div className="aspect-[16/9] overflow-hidden bg-maison-charcoal relative">
                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-maison-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>

                                    {post.image_url ? (
                                        <img
                                            src={post.image_url}
                                            alt={post.title}
                                            loading="lazy"
                                            decoding="async"
                                            width="800"
                                            height="450"
                                            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-maison-charcoal flex items-center justify-center text-maison-stone/30 font-serif italic text-xl">
                                            Nema Slike
                                        </div>
                                    )}
                                </div>
                            </Link>

                            {/* Meta: Date and Read Time */}
                            <div className="flex items-center gap-4 text-[11px] text-maison-stone uppercase tracking-widest mb-4">
                                <span>{format(new Date(post.published_at), 'dd. MMMM yyyy.', { locale: bs })}</span>
                                <span className="text-maison-gold/40">•</span>
                                <span>{getReadTime(post.body)}</span>
                            </div>

                            {/* Title */}
                            <Link to={`/journal/${post.slug}`}>
                                <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-normal leading-tight mb-5 text-maison-cream group-hover:text-maison-gold transition-colors duration-500">
                                    {post.title}
                                </h2>
                            </Link>

                            {/* Excerpt */}
                            <p className="text-maison-cream/60 text-sm font-light leading-relaxed mb-8 line-clamp-3">
                                {getExcerpt(post.body, 180)}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                <span className="px-3 py-1 text-[9px] uppercase tracking-widest border border-maison-gold/30 text-maison-gold/80 rounded-sm">
                                    Njega Kože
                                </span>
                                <span className="px-3 py-1 text-[9px] uppercase tracking-widest border border-maison-gold/30 text-maison-gold/80 rounded-sm">
                                    Luksuz
                                </span>
                            </div>

                            {/* Read Article Link */}
                            <Link
                                to={`/journal/${post.slug}`}
                                className="inline-flex items-center gap-3 text-[11px] uppercase tracking-widest text-maison-cream/80 hover:text-maison-gold transition-colors group/link"
                            >
                                <span>Pročitaj Članak</span>
                                <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" strokeWidth={1.5} />
                            </Link>
                        </article>
                    ))}
                </div>

                {/* Empty State */}
                {posts.length === 0 && (
                    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
                        <span className="text-6xl text-maison-stone/20 font-serif mb-4 italic">Prazno</span>
                        <p className="text-maison-cream/40 tracking-widest uppercase text-xs">Još nema objavljenih članaka.</p>
                    </div>
                )}
            </section>
        </div>
    );
};
