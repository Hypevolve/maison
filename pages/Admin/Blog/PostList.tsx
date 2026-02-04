import React, { useEffect, useState } from 'react';
import { supabase } from '../../../supabaseClient';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, FileText, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { bs } from 'date-fns/locale';

interface Post {
    id: string;
    title: string;
    published_at: string;
    is_published: boolean;
}

export const PostList = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPosts = async () => {
        const { data, error } = await supabase
            .from('content')
            .select('*')
            .order('published_at', { ascending: false });

        if (error) console.error('Error fetching posts:', error);
        else setPosts(data || []);
        setLoading(false);
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleDelete = async (id: string) => {
        if (window.confirm('Jeste li sigurni da želite obrisati ovaj članak?')) {
            const { error } = await supabase
                .from('content')
                .delete()
                .eq('id', id);

            if (error) alert('Greška pri brisanju: ' + error.message);
            else fetchPosts();
        }
    };

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-maison-gold" />
            </div>
        );
    }

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-maison-gold/10 pb-8">
                <div>
                    <h1 className="font-serif text-4xl md:text-5xl text-maison-cream mb-3">Content</h1>
                    <p className="text-maison-stone font-light text-sm tracking-wide uppercase">Manage your blog posts and articles</p>
                </div>
                <Link
                    to="/admin/content/new"
                    className="group flex items-center gap-3 px-6 py-3 bg-maison-gold text-maison-dark font-medium uppercase text-xs tracking-widest hover:bg-white transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                >
                    <Plus className="w-4 h-4" />
                    <span>New Post</span>
                </Link>
            </div>

            <div className="relative overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-maison-gold/20">
                            <th className="pb-4 pt-2 font-serif font-normal text-maison-stone text-sm uppercase tracking-widest w-[40%]">Title</th>
                            <th className="pb-4 pt-2 font-serif font-normal text-maison-stone text-sm uppercase tracking-widest">Status</th>
                            <th className="pb-4 pt-2 font-serif font-normal text-maison-stone text-sm uppercase tracking-widest">Date</th>
                            <th className="pb-4 pt-2 font-serif font-normal text-maison-stone text-sm uppercase tracking-widest text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-maison-gold/5">
                        {posts.map((post) => (
                            <tr key={post.id} className="group hover:bg-white/5 transition-colors">
                                <td className="py-6 pr-6">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-maison-gold/5 rounded-none border border-maison-gold/10 group-hover:border-maison-gold/30 transition-colors">
                                            <FileText className="w-5 h-5 text-maison-gold/70" />
                                        </div>
                                        <span className="font-serif text-lg text-maison-cream group-hover:text-maison-gold transition-colors">
                                            {post.title}
                                        </span>
                                    </div>
                                </td>
                                <td className="py-6">
                                    <span className={`px-3 py-1 text-[10px] uppercase tracking-widest border ${post.is_published
                                        ? 'border-green-500/20 text-green-400 bg-green-500/5'
                                        : 'border-yellow-500/20 text-yellow-400 bg-yellow-500/5'
                                        }`}>
                                        {post.is_published ? 'Published' : 'Draft'}
                                    </span>
                                </td>
                                <td className="py-6">
                                    <span className="text-sm font-light text-maison-stone">
                                        {format(new Date(post.published_at), 'MMM d, yyyy', { locale: bs })}
                                    </span>
                                </td>
                                <td className="py-6 text-right">
                                    <div className="flex justify-end items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Link
                                            to={`/admin/content/edit/${post.id}`}
                                            className="p-2 text-maison-stone hover:text-white transition-colors hover:bg-white/10 rounded-full"
                                            title="Edit"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(post.id)}
                                            className="p-2 text-red-400/70 hover:text-red-400 transition-colors hover:bg-red-500/10 rounded-full"
                                            title="Delete"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {posts.length === 0 && (
                            <tr>
                                <td colSpan={4} className="py-12 text-center text-maison-stone font-light italic">
                                    No posts found. Start writing your first article.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
