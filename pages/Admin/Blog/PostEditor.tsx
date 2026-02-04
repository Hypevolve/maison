import React, { useEffect, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '@/supabaseClient';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft, Save, Image as ImageIcon } from 'lucide-react';
import clsx from 'clsx';

export const PostEditor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [title, setTitle] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [isPublished, setIsPublished] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const editor = useEditor({
        extensions: [
            StarterKit,
            Image,
            Link.configure({
                openOnClick: false,
            }),
            Placeholder.configure({
                placeholder: 'Write something amazing...',
            }),
        ],
        content: '',
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[300px]',
            },
        },
    });

    useEffect(() => {
        if (id) {
            fetchPost(id);
        }
    }, [id, editor]);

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
            setImageUrl(data.image_url || '');
            setIsPublished(data.is_published);
            editor?.commands.setContent(data.body);
        }
    };

    const generateSlug = (text: string) => {
        return text
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '');
    };

    const savePost = async () => {
        if (!user || !editor) return;

        setIsSaving(true);
        const slug = generateSlug(title);
        const content = editor.getHTML();

        const postData = {
            title,
            slug: id ? undefined : slug, // Don't update slug for existing posts to avoid breaking links
            body: content,
            image_url: imageUrl,
            author_id: user.id,
            is_published: isPublished,
            published_at: isPublished ? new Date().toISOString() : null,
            updated_at: new Date().toISOString(),
        };

        if (!id) {
            // New post
            (postData as any).slug = slug; // Ensure slug is set for new posts
        }

        try {
            let result;
            if (id) {
                result = await supabase
                    .from('content')
                    .update(postData)
                    .eq('id', id);
            } else {
                result = await supabase
                    .from('content')
                    .insert([postData]);
            }

            if (result.error) throw result.error;

            navigate('/admin/content');
        } catch (error) {
            console.error('Error saving post:', error);
            alert('Failed to save post. Check console for details.');
        } finally {
            setIsSaving(false);
        }
    };

    if (!editor) {
        return null;
    }

    return (
        <div className="max-w-5xl mx-auto p-8">
            <div className="flex items-center justify-between mb-8">
                <button
                    onClick={() => navigate('/admin/content')}
                    className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Back to Posts
                </button>
                <button
                    onClick={savePost}
                    disabled={isSaving || !title}
                    className="flex items-center px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800 disabled:opacity-50 transition-all shadow-lg hover:shadow-xl"
                >
                    <Save className="w-4 h-4 mr-2" />
                    {isSaving ? 'Saving...' : 'Save Post'}
                </button>
            </div>

            <div className="space-y-6">
                <input
                    type="text"
                    placeholder="Post Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full text-5xl font-bold border-none focus:ring-0 placeholder-gray-300 bg-transparent"
                />

                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cover Image URL"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg border-none focus:ring-2 focus:ring-black/5"
                        />
                    </div>
                    <button
                        onClick={() => setIsPublished(!isPublished)}
                        className={clsx(
                            "px-4 py-2 rounded-lg font-medium transition-colors",
                            isPublished
                                ? "bg-green-100 text-green-700 hover:bg-green-200"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        )}
                    >
                        {isPublished ? 'Published' : 'Draft'}
                    </button>
                </div>

                <div className="min-h-[500px] border-t border-gray-100 pt-8">
                    <EditorContent editor={editor} />
                </div>
            </div>
        </div>
    );
};
