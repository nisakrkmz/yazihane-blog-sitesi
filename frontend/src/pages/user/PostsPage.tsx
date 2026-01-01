import React, { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { postService } from '../../services/post';
import { Post } from '../../types';
import { Card } from '../../components/shared/Card';
import { Button } from '../../components/shared/Button';
import { FileText, Clock, CheckCircle, XCircle, Eye, Edit, Trash2, AlertCircle, Calendar } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { resolveImageUrl } from '../../utils/resolveAssetUrl';

export const PostsPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'pending' | 'rejected' | 'draft'>('all');

  useEffect(() => {
    if (user?.id) {
      loadPosts();
    }
  }, [user]);

  const loadPosts = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      // user.id string olabilir, integer'a çevir
      const userId = typeof user.id === 'string' ? parseInt(user.id) : Number(user.id);
      const data = await postService.getUserPosts(userId);
      setPosts(data);
    } catch (error: any) {
      toast.error(error.message || 'Yazılar yüklenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (slug: string) => {
    if (!window.confirm('Bu yazıyı silmek istediğinize emin misiniz?')) return;

    try {
      await postService.remove(slug);
      toast.success('Yazı silindi');
      loadPosts();
    } catch (error: any) {
      toast.error(error.message || 'Yazı silinirken bir hata oluştu');
    }
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'published':
        return (
          <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium dark:bg-green-900/30 dark:text-green-400">
            <CheckCircle className="w-3 h-3" />
            Yayında
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-medium dark:bg-orange-900/30 dark:text-orange-400">
            <Clock className="w-3 h-3" />
            Bekleniyor
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-medium dark:bg-red-900/30 dark:text-red-400">
            <XCircle className="w-3 h-3" />
            Reddedildi
          </span>
        );
      case 'draft':
        return (
          <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium dark:bg-gray-900/30 dark:text-gray-400">
            <FileText className="w-3 h-3" />
            Taslak
          </span>
        );
      default:
        return null;
    }
  };

  const filteredPosts = posts.filter(post => {
    if (statusFilter === 'all') return true;
    return post.status === statusFilter;
  });

  if (!user) {
    return (
      <div className="p-6">
        <Card className="p-8 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Giriş Yapmalısınız</h2>
          <p className="text-gray-600 mb-4">Yazılarınızı görmek için lütfen giriş yapın.</p>
          <Button onClick={() => navigate('/login')}>Giriş Yap</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Yazılarım</h1>
          <p className="text-gray-600 dark:text-gray-400">Yazılarınızı yönetin ve durumlarını takip edin</p>
        </div>
        <Button onClick={() => navigate('/create')} className="bg-orange-600 hover:bg-orange-700">
          <FileText className="w-4 h-4 mr-2" />
          Yeni Yazı Oluştur
        </Button>
      </div>

      {/* Status Filters */}
      <Card className="p-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === 'all'
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'
              }`}
          >
            Tümü ({posts.length})
          </button>
          <button
            onClick={() => setStatusFilter('published')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === 'published'
                ? 'bg-green-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'
              }`}
          >
            Yayında ({posts.filter(p => p.status === 'published').length})
          </button>
          <button
            onClick={() => setStatusFilter('pending')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === 'pending'
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'
              }`}
          >
            Bekleniyor ({posts.filter(p => p.status === 'pending').length})
          </button>
          <button
            onClick={() => setStatusFilter('rejected')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === 'rejected'
                ? 'bg-red-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'
              }`}
          >
            Reddedildi ({posts.filter(p => p.status === 'rejected').length})
          </button>
          <button
            onClick={() => setStatusFilter('draft')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === 'draft'
                ? 'bg-gray-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'
              }`}
          >
            Taslak ({posts.filter(p => p.status === 'draft').length})
          </button>
        </div>
      </Card>

      {/* Posts List */}
      {loading ? (
        <Card className="p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Yazılar yükleniyor...</p>
        </Card>
      ) : filteredPosts.length === 0 ? (
        <Card className="p-8 text-center">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {statusFilter === 'all' ? 'Henüz yazı yok' : `${statusFilter} durumunda yazı yok`}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {statusFilter === 'all'
              ? 'İlk yazınızı oluşturmak için yukarıdaki butona tıklayın.'
              : 'Bu durumda henüz yazı bulunmuyor.'}
          </p>
          {statusFilter === 'all' && (
            <Button onClick={() => navigate('/create')} className="bg-orange-600 hover:bg-orange-700">
              Yeni Yazı Oluştur
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid gap-6">
          {filteredPosts.map((post) => (
            <Card key={post.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                {/* Cover Image */}
                {post.coverImage && (
                  <div className="md:w-32 md:h-32 w-full h-48 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={resolveImageUrl(post.coverImage)}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
                        {post.content}
                      </p>
                    </div>
                    {getStatusBadge(post.status)}
                  </div>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.createdAt).toLocaleDateString('tr-TR')}</span>
                    </div>
                    {post.viewsCount !== undefined && (
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        <span>{post.viewsCount} görüntülenme</span>
                      </div>
                    )}
                    {post.likesCount !== undefined && (
                      <div className="flex items-center gap-1">
                        <span>❤️ {post.likesCount} beğeni</span>
                      </div>
                    )}
                    {post.commentsCount !== undefined && (
                      <div className="flex items-center gap-1">
                        <span>💬 {post.commentsCount} yorum</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2">
                    <Link to={`/posts/${post.slug}`}>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        Görüntüle
                      </Button>
                    </Link>

                    <Link to={`/create?edit=${post.slug}`}>
                      <Button variant="outline" size="sm" className="text-blue-600 hover:text-blue-700 hover:border-blue-300">
                        <Edit className="w-4 h-4 mr-2" />
                        Düzenle
                      </Button>
                    </Link>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(post.slug)}
                      className="text-red-600 hover:text-red-700 hover:border-red-300"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Sil
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
