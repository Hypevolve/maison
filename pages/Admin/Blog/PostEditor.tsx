import React, { useEffect, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '@/supabaseClient';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft, Save, Image as ImageIcon, Globe, Search, ArrowUpRight, Sparkles } from 'lucide-react';

import clsx from 'clsx';

export const PostEditor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    // Core Fields
    const [title, setTitle] = useState('');
    const [body, setBody] = useState(''); // Store body for editor init
    const [imageUrl, setImageUrl] = useState('');
    const [isPublished, setIsPublished] = useState(false);

    // SEO Fields
    const [slug, setSlug] = useState('');
    const [metaTitle, setMetaTitle] = useState('');
    const [metaDescription, setMetaDescription] = useState('');
    const [keywords, setKeywords] = useState('');

    const [isSaving, setIsSaving] = useState(false);
    const [lastSaved, setLastSaved] = useState<Date | null>(null);

    const editor = useEditor({
        extensions: [
            StarterKit,
            Image,
            Link.configure({ openOnClick: false }),
            Placeholder.configure({ placeholder: 'Počnite pisati svoje remek-djelo...' }),
        ],
        editorProps: {
            attributes: {
                class: 'prose prose-lg prose-invert max-w-none focus:outline-none min-h-[500px]',
            },
        },
    });

    useEffect(() => {
        if (id) fetchPost(id);
    }, [id]);

    // Update editor content when body loads from fetch
    useEffect(() => {
        if (editor && body && editor.isEmpty) {
            editor.commands.setContent(body);
        }
    }, [body, editor]);

    const fetchPost = async (postId: string) => {
        const { data, error } = await supabase
            .from('content')
            .select('*')
            .eq('id', postId)
            .single();

        if (error) {
            console.error('Error fetching post:', error);
            return;
        }

        if (data) {
            setTitle(data.title);
            setSlug(data.slug);
            setImageUrl(data.image_url || '');
            setIsPublished(data.is_published);
            setBody(data.body); // Triggers useEffect to update editor

            // SEO Fields (handle if they are null)
            setMetaTitle(data.meta_title || '');
            setMetaDescription(data.meta_description || '');
            setKeywords(data.keywords || '');
        }
    };

    const generateSlug = (text: string) => {
        return text.toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '');
    };

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newTitle = e.target.value;
        setTitle(newTitle);
        if (!id) {
            setSlug(generateSlug(newTitle));
        }
    };

    const savePost = async () => {
        if (!user || !editor) return;

        setIsSaving(true);
        const content = editor.getHTML();
        const finalSlug = slug || generateSlug(title);

        const postData = {
            title,
            slug: finalSlug,
            body: content,
            image_url: imageUrl,
            author_id: user.id,
            is_published: isPublished,
            published_at: isPublished ? new Date().toISOString() : null,
            updated_at: new Date().toISOString(),
            // SEO
            meta_title: metaTitle,
            meta_description: metaDescription,
            keywords: keywords
        };

        try {
            let result;
            if (id) {
                result = await supabase.from('content').update(postData).eq('id', id);
            } else {
                result = await supabase.from('content').insert([postData]);
            }

            if (result.error) throw result.error;
            setLastSaved(new Date());

            if (!id && !result.error) {
                // If it was a new post, maybe navigate to edit mode? 
                // For now, let's just go back to list or stay here
                navigate('/admin/content');
            }
        } catch (error: any) {
            console.error('Error saving post:', error);
            alert('Greška pri spremanju: ' + error.message);
        } finally {
            setIsSaving(false);
        }
    };

    if (!editor) return null;

    return (
        <div className="min-h-screen bg-maison-dark text-maison-cream selection:bg-maison-gold selection:text-maison-dark pb-32">
            {/* Header / Toolbar */}
            <div className="sticky top-0 z-50 bg-maison-dark/95 backdrop-blur-md border-b border-white/5 px-8 py-5 flex items-center justify-between shadow-2xl">
                <div className="flex items-center gap-6">
                    <button onClick={() => navigate('/admin/content')} className="text-maison-stone hover:text-maison-gold transition-all duration-300 group flex items-center gap-2 text-[10px] uppercase tracking-ultra">
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        <span>Dnevnik</span>
                    </button>
                    <div className="h-6 w-[1px] bg-white/5"></div>
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-ultra text-maison-gold mb-0.5">{id ? 'Uređivanje unosa' : 'Novi unos'}</span>
                        {lastSaved && (
                            <span className="text-[9px] text-green-500/40 uppercase tracking-widest leading-none">
                                Automatski spremljeno {lastSaved.toLocaleTimeString()}
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 bg-white/[0.02] p-1.5 rounded-xl border border-white/5">
                        <button
                            onClick={() => setIsPublished(false)}
                            className={clsx("px-5 py-2 text-[10px] uppercase tracking-ultra rounded-lg transition-all", !isPublished ? "bg-maison-stone/20 text-white shadow-inner" : "text-maison-stone/40 hover:text-white")}
                        >
                            Nacrt
                        </button>
                        <button
                            onClick={() => setIsPublished(true)}
                            className={clsx("px-5 py-2 text-[10px] uppercase tracking-ultra rounded-lg transition-all", isPublished ? "bg-green-500/20 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.1)]" : "text-maison-stone/40 hover:text-white")}
                        >
                            Objavljeno
                        </button>
                    </div>

                    <button
                        onClick={savePost}
                        disabled={isSaving || !title}
                        className="flex items-center gap-3 px-8 py-3 bg-maison-gold text-maison-dark font-medium text-[10px] uppercase tracking-ultra hover:bg-white transition-all shadow-[0_0_25px_rgba(212,175,55,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.25)] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSaving ? <span className="animate-pulse">Spremanje...</span> : <>
                            <Save className="w-4 h-4" />
                            <span>Spremi unos</span>
                        </>}
                    </button>
                </div>
            </div>

            <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 p-8">

                {/* Main Editor Area */}
                <div className="lg:col-span-8 space-y-12 animate-in slide-in-from-bottom-6 duration-1000">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="w-8 h-[1px] bg-maison-gold/20" />
                            <p className="text-[10px] uppercase tracking-ultra text-maison-gold/60">Naslov</p>
                        </div>
                        <input
                            type="text"
                            aria-label="Article Title"
                            placeholder="Suština..."
                            value={title}
                            onChange={handleTitleChange}
                            className="w-full bg-transparent text-5xl md:text-7xl font-serif text-maison-cream placeholder:text-maison-stone/10 border-none outline-none focus:ring-0 leading-[1.1] italic font-light"
                        />
                    </div>

                    <div className="min-h-[60vh] text-maison-cream/80 prose-maison">
                        <EditorContent editor={editor} />
                    </div>
                </div>

                {/* Sidebar Settings */}
                <div className="lg:col-span-4 space-y-8">

                    {/* Cover Image Panel */}
                    <div className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 p-8 rounded-xl space-y-5 relative group hover:border-maison-gold/10 transition-all duration-500">

                        <div className="flex items-center gap-3 text-maison-gold text-[10px] uppercase tracking-ultra">
                            <ImageIcon className="w-3.5 h-3.5" />
                            <span>Estetski mediji</span>
                        </div>

                        <div className="aspect-[4/3] bg-maison-dark rounded-lg border border-white/5 flex items-center justify-center overflow-hidden relative group/img cursor-pointer">
                            {imageUrl ? (
                                <img src={imageUrl} alt="Cover" className="w-full h-full object-cover transition-transform duration-1000 group-hover/img:scale-110" />
                            ) : (
                                <div className="flex flex-col items-center gap-3 opacity-20 group-hover/img:opacity-40 transition-opacity">
                                    <Sparkles className="w-6 h-6" />
                                    <span className="text-[10px] uppercase tracking-ultra">Vizuelni držač</span>
                                </div>
                            )}
                            <div className="absolute inset-0 bg-maison-dark/80 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-maison-gold text-[9px] uppercase tracking-ultra border border-maison-gold/20 px-4 py-2 rounded-full">Istraži medije</span>
                            </div>
                        </div>
                        <input
                            type="text"
                            aria-label="Cover Image URL"
                            placeholder="Izvor URL-a slike..."
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            className="w-full bg-white/[0.02] border border-white/10 rounded-lg p-4 text-[11px] text-maison-cream focus:border-maison-gold/40 focus:bg-white/[0.05] outline-none transition-all placeholder:text-maison-stone/30"
                        />
                    </div>

                    {/* SEO Settings Panel */}
                    <div className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 p-8 rounded-xl space-y-6 relative group hover:border-maison-gold/10 transition-all duration-500">

                        <div className="flex items-center gap-3 text-maison-gold text-[10px] uppercase tracking-ultra">
                            <Search className="w-3.5 h-3.5" />
                            <span>Digitalno prisustvo</span>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[9px] uppercase tracking-ultra text-maison-stone block">URL Arhitektura</label>
                            <div className="flex items-center gap-2 bg-white/[0.02] border border-white/10 rounded-lg p-3.5 text-maison-stone/50 text-[11px]">
                                <span className="opacity-40">/journal/</span>
                                <input
                                    type="text"
                                    aria-label="URL Slug"
                                    value={slug}
                                    onChange={(e) => setSlug(e.target.value)}
                                    className="bg-transparent text-maison-cream flex-1 outline-none placeholder:text-maison-gold/20"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <label className="text-[9px] uppercase tracking-ultra text-maison-stone">Semantički naslov</label>
                                <span className={clsx("text-[9px] px-1.5 py-0.5 rounded-full border", metaTitle.length > 60 ? "border-red-500/20 text-red-500 bg-red-500/5" : "border-maison-gold/10 text-maison-gold/40")}>{metaTitle.length}/60</span>
                            </div>
                            <input
                                type="text"
                                aria-label="Meta Title"
                                value={metaTitle}
                                onChange={(e) => setMetaTitle(e.target.value)}
                                placeholder={title || "Naslov luksuznog brendiranja"}
                                className="w-full bg-white/[0.02] border border-white/10 rounded-lg p-4 text-[11px] text-maison-cream focus:border-maison-gold/40 focus:bg-white/[0.05] outline-none transition-all placeholder:text-maison-stone/30"
                            />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <label className="text-[9px] uppercase tracking-ultra text-maison-stone">Pronicljiv opis</label>
                                <span className={clsx("text-[9px] px-1.5 py-0.5 rounded-full border", metaDescription.length > 160 ? "border-red-500/20 text-red-500 bg-red-500/5" : "border-maison-gold/10 text-maison-gold/40")}>{metaDescription.length}/160</span>
                            </div>
                            <textarea
                                aria-label="Meta Description"
                                value={metaDescription}
                                onChange={(e) => setMetaDescription(e.target.value)}
                                placeholder="Prefinjen sažetak za digitalni svijet..."
                                rows={4}
                                className="w-full bg-white/[0.02] border border-white/10 rounded-lg p-4 text-[11px] text-maison-cream focus:border-maison-gold/40 focus:bg-white/[0.05] outline-none transition-all placeholder:text-maison-stone/30 resize-none"
                            />
                        </div>
                    </div>
                    {/* Keywords Panel */}
                    <div className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 p-8 rounded-xl space-y-4 relative group hover:border-maison-gold/10 transition-all duration-500">

                        <label className="text-[9px] uppercase tracking-ultra text-maison-gold block">Semantičke ključne riječi</label>
                        <input
                            type="text"
                            aria-label="Keywords"
                            value={keywords}
                            onChange={(e) => setKeywords(e.target.value)}
                            placeholder="skincare, luxury, gold..."
                            className="w-full bg-white/[0.02] border border-white/10 rounded-lg p-4 text-[11px] text-maison-cream focus:border-maison-gold/40 focus:bg-white/[0.05] outline-none transition-all placeholder:text-maison-stone/30"
                        />
                        <p className="text-[9px] text-maison-stone/40 italic tracking-wider">Odvojite ključne riječi zarezima za optimalno indeksiranje.</p>
                    </div>

                    {/* Preview Button */}
                    <a
                        href={`/journal/${slug || 'preview'}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-3 w-full py-5 border border-white/5 bg-white/[0.01] text-maison-cream text-[10px] uppercase tracking-ultra hover:bg-maison-gold/5 hover:border-maison-gold/20 hover:text-maison-gold transition-all duration-500 rounded-xl shadow-lg"
                    >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Pregled uživo</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-40" />
                    </a>

                </div>
            </div>
        </div>
    );
};
