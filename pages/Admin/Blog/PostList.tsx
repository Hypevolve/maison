import { useEffect, useState } from 'react';
import { supabase } from '../../../supabaseClient';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, FileText, Loader2 } from 'lucide-react';
import { format } from 'date-fns';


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
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-[1px] bg-maison-gold/40" />
            <p className="text-[10px] uppercase tracking-ultra text-maison-gold">Uredništvo</p>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <h1 className="font-serif text-4xl text-maison-cream italic font-light mb-2">Sadržaj</h1>
              <p className="text-maison-stone font-light text-sm tracking-wide">Upravljajte svojim unosima i člancima</p>
            </div>
            <Link
              to="/admin/content/new"
              className="group flex items-center gap-3 px-8 py-4 bg-maison-gold text-maison-dark font-medium uppercase text-[10px] tracking-widest hover:bg-white transition-all shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
              <Plus className="w-4 h-4" />
              <span>Novi unos</span>
            </Link>
          </div>
        </div>

        <div className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl overflow-hidden relative group hover:border-maison-gold/10 transition-all duration-500">

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.01]">
                  <th className="px-8 py-5 font-medium text-maison-stone text-[9px] uppercase tracking-ultra w-[45%]">Članak</th>
                  <th className="px-5 py-5 font-medium text-maison-stone text-[9px] uppercase tracking-ultra">Status</th>
                  <th className="px-5 py-5 font-medium text-maison-stone text-[9px] uppercase tracking-ultra">Datum</th>
                  <th className="px-8 py-5 font-medium text-maison-stone text-[9px] uppercase tracking-ultra text-right">Akcije</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {posts.map((post) => (
                  <tr key={post.id} className="group hover:bg-white/[0.02] transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-5">
                        <div className="p-3 bg-maison-gold/5 border border-white/5 group-hover:border-maison-gold/20 transition-all duration-500">
                          <FileText className="w-4 h-4 text-maison-gold/70" />
                        </div>
                        <span className="font-serif text-base text-maison-cream italic group-hover:text-maison-gold transition-colors">
                          {post.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-6">
                      <span className={`px-2.5 py-1 text-[9px] uppercase tracking-ultra border ${post.is_published
                        ? 'border-green-500/20 text-green-400 bg-green-500/5'
                        : 'border-maison-gold/20 text-maison-gold/70 bg-maison-gold/5'
                        } rounded-full`}>
                        {post.is_published ? 'Objavljeno' : 'Nacrt'}
                      </span>
                    </td>
                    <td className="px-5 py-6">
                      <span className="text-xs font-light text-maison-stone">
                        {format(new Date(post.published_at), 'MMM d, yyyy')}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end items-center gap-3">
                        <Link
                          to={`/admin/content/edit/${post.id}`}
                          className="p-2.5 text-maison-stone hover:text-white transition-all hover:bg-white/10 border border-transparent hover:border-white/10 rounded-lg"
                          title="Uredi"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="p-2.5 text-maison-stone hover:text-red-400 transition-all hover:bg-red-500/10 border border-transparent hover:border-red-500/10 rounded-lg"
                          title="Obriši"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {posts.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-8 py-16 text-center text-maison-stone font-light italic text-sm">
                      Nije pronađen nijedan članak. Započnite svoj prvi unos.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
};
