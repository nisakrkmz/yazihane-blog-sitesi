import React, { useEffect, useState } from 'react';
import { Card } from '../../components/shared/Card';
import { FileText, CheckCircle, XCircle, Search, Filter, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import { postService } from '../../services/post';
import { Post } from '../../types';
import { resolveImageUrl } from '../../utils/resolveAssetUrl';

export const PostsPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'published' | 'rejected'>('pending');

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const data = await postService.list();

      setPosts(data);
    } catch (error: any) {
      // console.error('[EditorPostsPage] Error loading posts:', error);
      toast.error(error.message || 'Yazılar yüklenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (slug: string, newStatus: 'published' | 'rejected') => {
    if (!window.confirm(`Bu yazıyı ${newStatus === 'published' ? 'yayınlamak' : 'reddetmek'} istediğinize emin misiniz?`)) return;

    try {
      await postService.update(slug, { status: newStatus });
      toast.success(`Yazı ${newStatus === 'published' ? 'yayınlandı' : 'reddedildi'}`);
      loadPosts();
    } catch (error: any) {
      toast.error(error.message || 'Durum güncellenirken bir hata oluştu');
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.User?.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' ? true : post.status === statusFilter;

    // Editörler draftları görmemeli (backend filtreliyor ama frontendde de emin olalım)
    const isNotDraft = post.status !== 'draft';

    return matchesSearch && matchesStatus && isNotDraft;
  });

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'published':
        return <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium dark:bg-green-900/30 dark:text-green-400">Yayında</span>;
      case 'pending':
        return <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-medium dark:bg-orange-900/30 dark:text-orange-400">Onay Bekliyor</span>;
      case 'rejected':
        return <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium dark:bg-red-900/30 dark:text-red-400">Reddedildi</span>;
      default:
        return <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium dark:bg-gray-900/30 dark:text-gray-400">Taslak</span>;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">İçerik İnceleme</h1>
          <p className="text-gray-600 dark:text-gray-400">Bekleyen yazıları inceleyin ve onaylayın</p>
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
          <div className="flex gap-2">
            <button
              onClick={() => setStatusFilter('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === 'pending' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}`}
            >
              Bekleyenler
            </button>
            <button
              onClick={() => setStatusFilter('published')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === 'published' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}`}
            >
              Yayınlananlar
            </button>
            <button
              onClick={() => setStatusFilter('rejected')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === 'rejected' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}`}
            >
              Reddedilenler
            </button>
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
                  <td colSpan={5} className="py-4 text-center text-gray-500">Kayıt bulunamadı.</td>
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
                        <span className="font-medium text-gray-900 dark:text-white">
                          {post.title}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-600 dark:text-gray-300">
                      {post.User?.username || 'Bilinmiyor'}
                    </td>
                    <td className="py-4">
                      {getStatusBadge(post.status)}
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

                        {(post.status === 'pending' || post.status === 'rejected') && (
                          <button
                            onClick={() => handleUpdateStatus(post.slug, 'published')}
                            className="p-2 text-gray-400 hover:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                            title={post.status === 'rejected' ? "Tekrar Yayınla" : "Onayla"}
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}

                        {(post.status === 'pending' || post.status === 'published') && (
                          <button
                            onClick={() => handleUpdateStatus(post.slug, 'rejected')}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title={post.status === 'published' ? "Yayından Kaldır" : "Reddet"}
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}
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
