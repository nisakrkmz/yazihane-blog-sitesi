import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePosts } from '../hooks/usePosts';
import { useComments } from '../hooks/useComments';
import { usePostLike } from '../hooks/useLikes';
import { useAuth } from '../hooks/useAuth';
import { Card } from '../components/shared/Card';
import { Button } from '../components/shared/Button';
import { Input } from '../components/shared/Input';
import {
  Heart,
  MessageSquare,
  User,
  Calendar,
  Send,
  Edit,
  Trash2,
  ArrowLeft,
  Clock,
  MoreVertical,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { resolveImageUrl } from '../utils/resolveAssetUrl';

export const PostDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { post, loading, fetchPostById } = usePosts();
  const { user } = useAuth();
  const postId = post?.id ? Number(post.id) : null;
  const { comments, loading: commentsLoading, addComment, deleteComment } = useComments(postId);
  const { isLiked, likeCount, toggleLike, loading: likeLoading } = usePostLike(postId);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    if (slug) {
      fetchPostById(slug);
    }
  }, [slug, fetchPostById]);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;

    setIsSubmitting(true);
    try {
      await addComment(newComment.trim());
      setNewComment('');
    } catch (error) {
      // Error already handled in hook
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    if (!confirm('Bu yorumu silmek istediğinize emin misiniz?')) return;
    
    try {
      await deleteComment(commentId);
    } catch (error) {
      // Error already handled in hook
    }
  };

  const handleLike = async () => {
    if (!user) {
      toast.error('Beğenmek için giriş yapmalısınız');
      navigate('/login');
      return;
    }
    await toggleLike();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-8 animate-pulse">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-6">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
          </div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
          </div>
        </Card>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <Card className="p-8 max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-4">Yazı bulunamadı</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Aradığınız yazı mevcut değil veya silinmiş olabilir.
            </p>
        <Link to="/">
              <Button className="w-full">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Ana Sayfaya Dön
              </Button>
        </Link>
          </Card>
        </div>
      </div>
    );
  }

  const author = post.User?.username || 'Bilinmeyen';
  const isAuthor = user?.id === post.userId;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link to="/">
          <Button variant="outline" size="sm" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Geri Dön
          </Button>
        </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Post Card */}
            <Card className="p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                    {author[0]?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{author}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mt-1">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.createdAt).toLocaleDateString('tr-TR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{new Date(post.createdAt).toLocaleTimeString('tr-TR', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}</span>
                      </div>
                    </div>
                  </div>
                </div>
                {isAuthor && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              {post.title}
            </h1>

              {/* Cover Image */}
              {post.coverImage && (
                <div className="mb-6 rounded-lg overflow-hidden shadow-md">
                  <img
                    src={resolveImageUrl(post.coverImage)}
                    alt={post.title}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              {/* Content */}
              <div className="prose dark:prose-invert max-w-none mb-8 text-gray-700 dark:text-gray-300 leading-relaxed">
                <div className="whitespace-pre-wrap">{post.content}</div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={handleLike}
                  disabled={likeLoading}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isLiked
                      ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                      : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                  } ${likeLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span className="font-semibold">{likeCount || 0}</span>
                  <span className="hidden sm:inline">Beğen</span>
                </button>

                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                  <MessageSquare className="w-5 h-5" />
                  <span className="font-semibold">{post.commentsCount || comments.length || 0}</span>
                  <span className="hidden sm:inline">Yorum</span>
                </div>
            </div>
          </Card>

          {/* Comments Section */}
            <Card className="p-6 sm:p-8 shadow-lg" id="comments">
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Yorumlar ({comments.length})
              </h2>

              {commentsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="flex gap-4">
                        <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                        <div className="flex-1">
                          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2"></div>
                          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                  </div>
                  </div>
                </div>
              ))}
            </div>
              ) : comments.length === 0 ? (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Henüz yorum yapılmamış. İlk yorumu siz yapın!</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {comments.map((comment) => {
                    const isCommentAuthor = user?.id === comment.userId;
                    const commentAuthor = comment.User?.username || 'Bilinmeyen';

                    return (
                      <div
                        key={comment.id}
                        className="flex gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                      >
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold shadow-md">
                          {commentAuthor[0]?.toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <div>
                              <p className="font-semibold text-gray-900 dark:text-white">
                                {commentAuthor}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {new Date(comment.createdAt).toLocaleDateString('tr-TR', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </p>
                            </div>
                            {isCommentAuthor && (
                              <button
                                onClick={() => handleDeleteComment(comment.id)}
                                className="p-1 text-red-500 hover:text-red-700 dark:hover:text-red-400 transition-colors"
                                title="Yorumu sil"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                            {comment.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

            {/* Comment Form */}
              {user ? (
              <form onSubmit={handleCommentSubmit} className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold shadow-md">
                      {user.username[0]?.toUpperCase() || 'U'}
                    </div>
                    <div className="flex-1">
                  <Input
                    type="text"
                    placeholder="Yorumunuzu yazın..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                        className="w-full"
                        disabled={isSubmitting}
                  />
                    </div>
                    <Button
                      type="submit"
                      disabled={!newComment.trim() || isSubmitting}
                      className="flex items-center gap-2"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <>
                    <Send className="w-4 h-4" />
                          <span className="hidden sm:inline">Gönder</span>
                        </>
                      )}
                  </Button>
                </div>
              </form>
              ) : (
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Yorum yapmak için lütfen giriş yapın.
                  </p>
                <Link to="/login">
                    <Button>Giriş Yap</Button>
                </Link>
              </div>
            )}
          </Card>
        </div>

          {/* Sidebar */}
        <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Author Card */}
              <Card className="p-6 shadow-lg">
                <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Yazar</h3>
            <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-xl shadow-md">
                    {author[0]?.toUpperCase() || 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-lg text-gray-900 dark:text-white truncate">
                      {author}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Yazar</p>
                  </div>
              </div>
                {user && user.id !== post.userId && (
                  <Button variant="outline" className="w-full mt-4">
                  Takip Et
                </Button>
                )}
              </Card>

              {/* Stats Card */}
              <Card className="p-6 shadow-lg">
                <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">İstatistikler</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Beğeni</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{likeCount || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Yorum</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {post.commentsCount || comments.length || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Görüntülenme</span>
                    <span className="font-semibold text-gray-900 dark:text-white">-</span>
              </div>
            </div>
          </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
