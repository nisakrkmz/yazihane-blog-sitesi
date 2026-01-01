import React, { useEffect, useState } from 'react';
import { Card } from '../../components/shared/Card';
import { FileText, Edit, Trash2, Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';
import { postService } from '../../services/post';
import { Post } from '../../types';
import { resolveImageUrl } from '../../utils/resolveAssetUrl';

export const PostsPage: React.FC = () => {
    const [posts, setPosts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        try {
            const data = await postService.list();
            setPosts(data);
        } catch (error) {
            toast.error('Yazılar yüklenirken bir hata oluştu');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (slug: string) => {
        if (!window.confirm('Bu yazıyı silmek istediğinize emin misiniz?')) return;

        try {
            await postService.remove(slug);
            toast.success('Yazı başarıyla silindi');
            loadPosts();
        } catch (error) {
            toast.error('Yazı silinirken bir hata oluştu');
        }
    };

    const filteredPosts = posts.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.User?.username.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Yazı Yönetimi</h1>
                    <p className="text-gray-600 dark:text-gray-400">Yazıhane yazılarını düzenleyin ve yönetin</p>
                </div>
            </div>

            <Card className="p-6">
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Yazı veya yazar ara..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none transition-colors"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="pb-3 text-sm font-medium text-gray-500 dark:text-gray-400">Yazı</th>
                                <th className="pb-3 text-sm font-medium text-gray-500 dark:text-gray-400">Yazar</th>
                                <th className="pb-3 text-sm font-medium text-gray-500 dark:text-gray-400">Durum</th>
                                <th className="pb-3 text-sm font-medium text-gray-500 dark:text-gray-400">Tarih</th>
                                <th className="pb-3 text-sm font-medium text-gray-500 dark:text-gray-400 text-right">İşlemler</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="py-4 text-center text-gray-500">Yükleniyor...</td>
                                </tr>
                            ) : filteredPosts.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="py-4 text-center text-gray-500">Yazı bulunamadı.</td>
                                </tr>
                            ) : (
                                filteredPosts.map((post) => (
                                    <tr key={post.id} className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                        <td className="py-4 pr-4">
                                            <div className="flex items-center gap-3">
                                                {post.coverImage ? (
                                                    <img src={resolveImageUrl(post.coverImage)} alt={post.title} className="w-10 h-10 rounded object-cover" />
                                                ) : (
                                                    <div className="w-10 h-10 rounded bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                                                        <FileText className="w-5 h-5 text-gray-400" />
                                                    </div>
                                                )}
                                                <span className="font-medium text-gray-900 dark:text-white group-hover:text-orange-500 transition-colors">
                                                    {post.title}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-4 text-gray-600 dark:text-gray-300">
                                            {post.User?.username || 'Bilinmiyor'}
                                        </td>
                                        <td className="py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${post.status === 'published'
                                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                }`}>
                                                {post.status === 'published' ? 'Yayında' : 'Taslak'}
                                            </span>
                                        </td>
                                        <td className="py-4 text-gray-500 dark:text-gray-400 text-sm">
                                            {new Date(post.createdAt).toLocaleDateString('tr-TR')}
                                        </td>
                                        <td className="py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => window.open(`/posts/${post.slug}`, '_blank')}
                                                    className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                                    title="Görüntüle"
                                                >
                                                    <FileText className="w-4 h-4" />
                                                </button>
                                                {/* Admin does not edit content, only removes */}
                                                <button
                                                    onClick={() => handleDelete(post.slug)}
                                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                    title="Kalıcı Olarak Sil"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
