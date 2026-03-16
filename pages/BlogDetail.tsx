import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/supabaseClient';
import { format } from 'date-fns';
import { bs } from 'date-fns/locale';
import { ArrowLeft, Link as LinkIcon, Heart, Share2 } from 'lucide-react';

interface Post {
    id: string;
    title: string;
    body: string;
    image_url: string;
    published_at: string;
    slug: string;
    profiles: {
        email: string;
    };
}

// Estimate read time
const getReadTime = (html: string) => {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    const text = tmp.textContent || tmp.innerText || "";
    const words = text.split(/\s+/).length;
    return Math.ceil(words / 200);
};

export const BlogDetail = () => {
    const { slug } = useParams();
    const [post, setPost] = useState<Post | null>(null);
    const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (slug) {
            fetchPost(slug);
        }
    }, [slug]);

    const fetchPost = async (slug: string) => {
        try {
            setLoading(true); // Force loading state to prevent stale content

            // Fetch current post
            const { data: currentPost, error } = await supabase
                .from('content')
                .select(`
                    *,
                    profiles:author_id (email)
                `)
                .eq('slug', slug)
                .single();

            if (error) throw error;
            setPost(currentPost);

            // Fetch related posts (excluding current)
            const { data: related } = await supabase
                .from('content')
                .select('*')
                .neq('id', currentPost.id)
                .eq('is_published', true)
                .order('published_at', { ascending: false })
                .limit(2);

            setRelatedPosts(related || []);

        } catch (error) {
            console.error('Error fetching post:', error);
        } finally {
            setLoading(false);
        }
    };

    // Update meta tags for social media sharing
    useEffect(() => {
        if (!post) return;

        // Save original title to restore later
        const originalTitle = document.title;
        document.title = `${post.title} | Maison de MS Journal`;

        const setMetaTag = (property: string, content: string, isName = false) => {
            const attr = isName ? 'name' : 'property';
            let meta = document.querySelector(`meta[${attr}="${property}"]`);
            if (!meta) {
                meta = document.createElement('meta');
                meta.setAttribute(attr, property);
                document.head.appendChild(meta);
            }
            meta.setAttribute('content', content);
            return meta;
        };

        const metaTags = [
            setMetaTag('og:title', post.title),
            setMetaTag('og:type', 'article'),
            setMetaTag('og:url', window.location.href),
            post.image_url ? setMetaTag('og:image', post.image_url) : null,
            setMetaTag('twitter:card', 'summary_large_image', true),
            setMetaTag('twitter:title', post.title, true),
            post.image_url ? setMetaTag('twitter:image', post.image_url, true) : null,
        ].filter(Boolean) as HTMLMetaElement[];

        return () => {
            document.title = originalTitle;
            metaTags.forEach(tag => {
                if (tag && tag.parentNode) {
                    tag.parentNode.removeChild(tag);
                }
            });
        };
    }, [post]);

    if (loading) {
        return (
            <div className="min-h-screen bg-maison-dark flex justify-center items-center">
                <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-maison-gold/10 rounded-full blur-[100px] animate-pulse"></div>
                <div className="text-maison-gold font-serif italic text-2xl animate-pulse">Učitavanje...</div>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="min-h-screen bg-maison-dark pt-32 px-6 text-center text-maison-cream">
                <h1 className="text-3xl font-serif mb-6">Članak nije pronađen.</h1>
                <Link to="/journal" className="text-maison-gold hover:text-white transition-colors uppercase text-xs tracking-widest border-b border-maison-gold pb-1">
                    Povratak
                </Link>
            </div>
        );
    }

    const authorName = post.profiles?.email?.split('@')[0] || 'Maison de MS';
    const readTime = getReadTime(post.body);

    return (
        <article className="min-h-screen bg-maison-dark text-maison-cream">

            {/* ===== HEADER SECTION ===== */}
            <header className="relative pt-40 md:pt-48 pb-20 md:pb-32 px-6 md:px-12 lg:px-20 max-w-[1600px] mx-auto text-center z-10">

                {/* Atmosphere */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-maison-gold/5 rounded-full blur-[150px] pointer-events-none -z-10"></div>

                {/* Back Link - Positioned Left */}
                <div className="absolute left-6 md:left-12 lg:left-20 top-32 md:top-40">
                    <Link
                        to="/journal"
                        className="inline-flex items-center gap-2 text-maison-stone/60 hover:text-maison-gold transition-colors text-[10px] uppercase tracking-widest group"
                    >
                        <ArrowLeft className="w-3 h-3 transform group-hover:-translate-x-1 transition-transform" strokeWidth={1} />
                        Povratak
                    </Link>
                </div>

                {/* Date */}
                <div className="mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    <span className="text-maison-stone/50 text-[10px] uppercase tracking-[0.3em] font-medium">
                        {format(new Date(post.published_at), 'dd. MMMM yyyy.', { locale: bs })}
                    </span>
                </div>

                {/* Title - Large Centered Italic */}
                <h1
                    className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1] font-light italic text-maison-cream mb-12 max-w-6xl mx-auto opacity-0 animate-fade-in-up"
                    style={{ animationDelay: '0.3s' }}
                >
                    {post.title}
                </h1>

                {/* Separator Line */}
                <div className="w-12 h-[1px] bg-maison-gold/30 mx-auto mb-10 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}></div>

                {/* Author / Category Line */}
                <div className="flex items-center justify-center gap-6 text-[10px] uppercase tracking-[0.2em] text-maison-stone opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                    <span>Autor: {authorName}</span>
                    <span className="text-maison-gold/40">•</span>
                    <span className="text-maison-gold">Uredništvo</span>
                    <span className="text-maison-gold/40">•</span>
                    <span>{readTime} min čitanja</span>
                </div>
            </header>

            {/* ===== HERO IMAGE - Full Width ===== */}
            {post.image_url && (
                <div className="w-full px-6 md:px-12 lg:px-20 mb-24 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                    <div className="max-w-[1600px] mx-auto overflow-hidden">
                        <img
                            src={post.image_url}
                            alt={post.title}
                            className="w-full aspect-[16/9] md:aspect-[21/9] object-cover filter brightness-[0.85]"
                        />
                    </div>
                </div>
            )}

            {/* ===== ARTICLE BODY - Centered Narrow ===== */}
            <div className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="max-w-[720px] mx-auto">
                    <div
                        className="
                            prose prose-lg md:prose-xl prose-invert max-w-none
                            
                            prose-headings:font-serif 
                            prose-headings:font-normal 
                            prose-headings:text-maison-cream 
                            prose-headings:not-italic
                            prose-headings:tracking-tight
                            prose-headings:leading-tight
                            prose-headings:mt-12
                            prose-headings:mb-6
                            
                            prose-h2:text-3xl
                            prose-h2:md:text-4xl
                            
                            prose-p:text-maison-cream/80 
                            prose-p:font-sans 
                            prose-p:font-light 
                            prose-p:leading-[1.9]
                            prose-p:text-base
                            prose-p:md:text-lg
                            prose-p:mb-6
                            
                            prose-a:text-maison-gold 
                            prose-a:no-underline 
                            hover:prose-a:underline
                            
                            prose-blockquote:border-l-maison-gold 
                            prose-blockquote:border-l-2
                            prose-blockquote:text-maison-gold/90 
                            prose-blockquote:font-serif 
                            prose-blockquote:italic 
                            prose-blockquote:pl-8
                            prose-blockquote:my-10
                            
                            prose-strong:text-maison-cream 
                            prose-strong:font-medium
                            
                            prose-ul:text-maison-cream/70
                            prose-li:my-2
                            
                            prose-img:rounded-none
                            prose-img:my-12
                        "
                        dangerouslySetInnerHTML={{ __html: post.body }}
                    />
                </div>
            </div>

            {/* ===== TAGS & SHARE SECTION ===== */}
            <div className="px-6 md:px-12 lg:px-20 border-t border-b border-maison-charcoal py-12 mb-32">
                <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">

                    {/* Tags */}
                    <div className="flex flex-wrap gap-3">
                        <span className="px-5 py-2 text-[10px] uppercase tracking-widest border border-maison-gold/20 text-maison-gold/80 hover:bg-maison-gold hover:text-maison-dark transition-all duration-300 cursor-pointer">
                            Njega Kože
                        </span>
                        <span className="px-5 py-2 text-[10px] uppercase tracking-widest border border-maison-gold/20 text-maison-gold/80 hover:bg-maison-gold hover:text-maison-dark transition-all duration-300 cursor-pointer">
                            Zlatni Rituali
                        </span>
                        <span className="px-5 py-2 text-[10px] uppercase tracking-widest border border-maison-gold/20 text-maison-gold/80 hover:bg-maison-gold hover:text-maison-dark transition-all duration-300 cursor-pointer">
                            Luksuz
                        </span>
                    </div>

                    {/* Share Icons */}
                    <div className="flex items-center gap-6">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-maison-stone/50">Podijeli</span>
                        <div className="flex items-center gap-4">
                            <button className="text-maison-stone hover:text-maison-gold transition-colors transform hover:scale-110 duration-300">
                                <LinkIcon className="w-4 h-4" strokeWidth={1} />
                            </button>
                            <button className="text-maison-stone hover:text-maison-gold transition-colors transform hover:scale-110 duration-300">
                                <Heart className="w-4 h-4" strokeWidth={1} />
                            </button>
                            <button className="text-maison-stone hover:text-maison-gold transition-colors transform hover:scale-110 duration-300">
                                <Share2 className="w-4 h-4" strokeWidth={1} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== RELATED STORIES ===== */}
            {relatedPosts.length > 0 && (
                <div className="px-6 md:px-12 lg:px-20 pb-32">
                    <div className="max-w-[1200px] mx-auto">
                        <div className="flex items-center justify-between mb-16">
                            <span className="text-maison-gold text-[10px] uppercase tracking-[0.2em]">Povezani članci</span>
                            <div className="h-[1px] flex-1 bg-maison-charcoal ml-8"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                            {relatedPosts.map((related) => (
                                <Link to={`/journal/${related.slug}`} key={related.id} className="group block">
                                    <div className="aspect-[16/9] overflow-hidden mb-8 bg-maison-charcoal">
                                        <div className="w-full h-full relative">
                                            {related.image_url && (
                                                <img
                                                    src={related.image_url}
                                                    alt={related.title}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                                                />
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-maison-stone mb-3">
                                        <span>{format(new Date(related.published_at), 'dd. MMMM yyyy.', { locale: bs })}</span>
                                        <span className="text-maison-gold/40">•</span>
                                        <span>Uredništvo</span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-serif text-maison-cream group-hover:text-maison-gold transition-colors leading-tight">
                                        {related.title}
                                    </h3>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}

        </article>
    );
};
