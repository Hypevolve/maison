import React, { useEffect, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '@/supabaseClient';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft, Save, Image as ImageIcon, Globe, Search, ArrowUpRight } from 'lucide-react';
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
            Placeholder.configure({ placeholder: 'Start writing your masterpiece...' }),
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
            alert('Failed to save: ' + error.message);
        } finally {
            setIsSaving(false);
        }
    };

    if (!editor) return null;

    return (
        <div className="min-h-screen bg-maison-dark text-maison-cream font-sans pb-32">
            {/* Header / Toolbar */}
            <div className="sticky top-0 z-50 bg-maison-dark/95 backdrop-blur-md border-b border-maison-gold/10 px-8 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/admin/content')} className="text-maison-stone hover:text-maison-gold transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div className="h-6 w-[1px] bg-maison-gold/10"></div>
                    <span className="text-[10px] uppercase tracking-widest text-maison-gold/60">{id ? 'Editing Post' : 'New Article'}</span>
                    {lastSaved && <span className="text-[10px] text-green-500/50 ml-4 animate-pulse">Saved {lastSaved.toLocaleTimeString()}</span>}
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-maison-gold/5 px-1 p-1 rounded-lg border border-maison-gold/10">
                        <button
                            onClick={() => setIsPublished(false)}
                            className={clsx("px-4 py-1.5 text-[10px] uppercase tracking-widest rounded-md transition-all", !isPublished ? "bg-maison-stone/20 text-white" : "text-maison-stone hover:text-white")}
                        >
                            Draft
                        </button>
                        <button
                            onClick={() => setIsPublished(true)}
                            className={clsx("px-4 py-1.5 text-[10px] uppercase tracking-widest rounded-md transition-all", isPublished ? "bg-green-500/20 text-green-400" : "text-maison-stone hover:text-white")}
                        >
                            Published
                        </button>
                    </div>

                    <button
                        onClick={savePost}
                        disabled={isSaving || !title}
                        className="flex items-center gap-2 px-6 py-2.5 bg-maison-gold text-maison-dark font-medium text-xs uppercase tracking-widest hover:bg-white transition-all rounded-sm shadow-[0_0_15px_rgba(230,198,139,0.1)] hover:shadow-[0_0_20px_rgba(230,198,139,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSaving ? <span className="animate-pulse">Saving...</span> : <>
                            <Save className="w-4 h-4" />
                            <span>Save Changes</span>
                        </>}
                    </button>
                </div>
            </div>

            <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 p-8">

                {/* Main Editor Area */}
                <div className="lg:col-span-8 space-y-8 animate-in slide-in-from-bottom-4 duration-700">
                    <input
                        type="text"
                        aria-label="Article Title"
                        placeholder="Article Title..."
                        value={title}
                        onChange={handleTitleChange}
                        className="w-full bg-transparent text-5xl md:text-6xl font-serif text-maison-cream placeholder:text-maison-stone/20 border-none outline-none focus:ring-0 leading-tight"
                    />

                    <div className="min-h-[60vh] text-maison-cream/80">
                        <EditorContent editor={editor} />
                    </div>
                </div>

                {/* Sidebar Settings */}
                <div className="lg:col-span-4 space-y-8">

                    {/* Cover Image Panel */}
                    <div className="bg-maison-charcoal/50 border border-maison-gold/10 p-6 rounded-sm space-y-4">
                        <div className="flex items-center gap-2 text-maison-gold text-[10px] uppercase tracking-[0.2em] mb-2">
                            <ImageIcon className="w-3 h-3" />
                            <span>Cover Media</span>
                        </div>

                        <div className="aspect-video bg-maison-dark border border-dashed border-maison-stone/30 flex items-center justify-center overflow-hidden relative group">
                            {imageUrl ? (
                                <img src={imageUrl} alt="Cover" className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-maison-stone/30 text-xs uppercase tracking-widest">No Image</span>
                            )}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white text-xs">Change Image</span>
                            </div>
                        </div>
                        <input
                            type="text"
                            aria-label="Cover Image URL"
                            placeholder="https://..."
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            className="w-full bg-maison-dark border border-maison-stone/20 p-3 text-xs text-maison-cream focus:border-maison-gold outline-none"
                        />
                    </div>

                    {/* SEO Settings Panel */}
                    <div className="bg-maison-charcoal/50 border border-maison-gold/10 p-6 rounded-sm space-y-6">
                        <div className="flex items-center gap-2 text-maison-gold text-[10px] uppercase tracking-[0.2em] mb-2">
                            <Search className="w-3 h-3" />
                            <span>SEO Optimization</span>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest text-maison-stone">Slug</label>
                            <div className="flex items-center gap-2 bg-maison-dark border border-maison-stone/20 p-3 text-maison-stone/50 text-xs">
                                <span>/journal/</span>
                                <input
                                    type="text"
                                    aria-label="URL Slug"
                                    value={slug}
                                    onChange={(e) => setSlug(e.target.value)}
                                    className="bg-transparent text-maison-gold flex-1 outline-none"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <label className="text-[10px] uppercase tracking-widest text-maison-stone">Meta Title</label>
                                <span className={clsx("text-[9px]", metaTitle.length > 60 ? "text-red-400" : "text-green-500/50")}>{metaTitle.length}/60</span>
                            </div>
                            <input
                                type="text"
                                aria-label="Meta Title"
                                value={metaTitle}
                                onChange={(e) => setMetaTitle(e.target.value)}
                                placeholder={title || "SEO Title"}
                                className="w-full bg-maison-dark border border-maison-stone/20 p-3 text-xs text-maison-cream focus:border-maison-gold outline-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <label className="text-[10px] uppercase tracking-widest text-maison-stone">Meta Description</label>
                                <span className={clsx("text-[9px]", metaDescription.length > 160 ? "text-red-400" : "text-green-500/50")}>{metaDescription.length}/160</span>
                            </div>
                            <textarea
                                aria-label="Meta Description"
                                value={metaDescription}
                                onChange={(e) => setMetaDescription(e.target.value)}
                                placeholder="Brief summary of the article..."
                                rows={3}
                                className="w-full bg-maison-dark border border-maison-stone/20 p-3 text-xs text-maison-cream focus:border-maison-gold outline-none resize-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest text-maison-stone">Keywords</label>
                            <input
                                type="text"
                                aria-label="Keywords"
                                value={keywords}
                                onChange={(e) => setKeywords(e.target.value)}
                                placeholder="skincare, luxury, gold..."
                                className="w-full bg-maison-dark border border-maison-stone/20 p-3 text-xs text-maison-cream focus:border-maison-gold outline-none"
                            />
                            <p className="text-[9px] text-maison-stone/50 italic">Separate keywords with commas.</p>
                        </div>
                    </div>

                    {/* Preview Button */}
                    <a
                        href={`/journal/${slug || 'preview'}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-4 border border-maison-gold/20 text-maison-gold text-xs uppercase tracking-widest hover:bg-maison-gold/5 transition-all"
                    >
                        <Globe className="w-3 h-3" />
                        <span>Preview Article</span>
                        <ArrowUpRight className="w-3 h-3" />
                    </a>

                </div>
            </div>
        </div>
    );
};
