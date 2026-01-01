import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { postService } from '../services/post';
import { Card } from '../components/shared/Card';
import { Button } from '../components/shared/Button';
import { ImageUpload } from "../components/shared/ImageUpload"
import { FileText, Image as ImageIcon, Megaphone, Send, Save, Loader } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';

export const CreatePostPage: React.FC = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editSlug = searchParams.get('edit');

  const [activeTab, setActiveTab] = useState<'post' | 'photo' | 'announcement'>('post');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const [loadingData, setLoadingData] = useState(false);

  // Auth kontrolü: User yüklenince tab'i ayarla
  useEffect(() => {
    if (!isLoading && user) {
      // Eğer admin/editör değilse ve tab yetkisi olmayan bir şeyse, post'a çek
      if (user.role === 'user' && activeTab === 'announcement') {
        setActiveTab('post');
      }
    }
  }, [isLoading, user, activeTab]);

  // Edit modu: Verileri yükle
  useEffect(() => {
    const loadPost = async () => {
      if (editSlug) {
        try {
          setLoadingData(true);

          const post = await postService.getBySlug(editSlug);

          setTitle(post.title);
          setContent(post.content);
          if (post.coverImage) setCoverImage(post.coverImage);
          // Tabı post olarak ayarla (şimdilik sadece yazı düzenleme destekliyoruz)
          setActiveTab('post');
        } catch (error: any) {
          // console.error('Error loading post:', error);
          toast.error('Yazı yüklenemedi: ' + (error.message || 'Bilinmeyen hata'));
          // navigate('/create'); // Debug için kapattık
        } finally {
          setLoadingData(false);
        }
      }
    };
    loadPost();
  }, [editSlug]);

  const handleSubmit = async (targetStatus: 'pending' | 'draft' = 'pending') => {
    if (!title.trim() || !content.trim()) {
      toast.error('Lütfen başlık ve içerik giriniz');
      return;
    }

    if (activeTab === 'post' && !coverImage && targetStatus !== 'draft') {
      // Draft için kapak fotosu zorunlu olmasın
      toast.error('Lütfen kapak görseli yükleyiniz');
      return;
    }

    setSubmitting(true);
    try {
      const postData = {
        title,
        content,
        coverImage,
        status: targetStatus
      };

      if (editSlug) {
        // Update
        await postService.update(editSlug, postData);
        toast.success(targetStatus === 'draft' ? 'Taslak güncellendi' : 'Yazı güncellendi ve incelemeye gönderildi');
      } else {
        // Create
        await postService.create(postData);
        toast.success(targetStatus === 'draft' ? 'Taslak oluşturuldu' : 'Yazı incelemeye gönderildi');
      }

      navigate('/profile');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Bir hata oluştu');
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading || loadingData) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <Loader className="w-8 h-8 animate-spin text-orange-600" />
          <p className="text-gray-500">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-6 text-center">
        <p>Lütfen önce giriş yapın.</p>
        <Button onClick={() => navigate('/login')} className="mt-4">Giriş Yap</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        {editSlug ? 'Yazıyı Düzenle' : 'İçerik Oluştur'}
      </h1>

      {!editSlug && (
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('post')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${activeTab === 'post'
              ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20'
              : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
          >
            <FileText className="w-5 h-5" />
            Yazıhane Yazısı
          </button>
          {(user.role === 'admin' || user.role === 'editor') && (
            <>
              <button
                onClick={() => setActiveTab('photo')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${activeTab === 'photo'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
              >
                <ImageIcon className="w-5 h-5" />
                Fotoğraf Paylaş
              </button>
              <button
                onClick={() => setActiveTab('announcement')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${activeTab === 'announcement'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
              >
                <Megaphone className="w-5 h-5" />
                Duyuru Yap
              </button>
            </>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Başlık
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="İçeriğiniz için dikkat çekici bir başlık girin"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  İçerik
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Düşüncelerinizi paylaşın..."
                  rows={12}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-orange-500 outline-none transition-all resize-none"
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
              Kapak Görseli
            </label>
            <ImageUpload
              value={coverImage}
              onChange={setCoverImage}
              className="aspect-video"
            />
          </Card>

          <Card className="p-6">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Yayınlama</h3>
            <div className="space-y-3">
              <Button
                onClick={() => handleSubmit('pending')}
                disabled={submitting}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                {submitting ? (
                  <Loader className="w-4 h-4 animate-spin mr-2" />
                ) : (
                  <Send className="w-4 h-4 mr-2" />
                )}
                İncelemeye Gönder
              </Button>

              <Button
                onClick={() => handleSubmit('draft')}
                disabled={submitting}
                variant="outline"
                className="w-full"
              >
                <Save className="w-4 h-4 mr-2" />
                Taslak Olarak Kaydet
              </Button>

              <p className="text-xs text-gray-500 text-center mt-2">
                {activeTab === 'post'
                  ? 'Yazınız editör onayına gönderilecektir.'
                  : activeTab === 'photo'
                    ? 'Fotoğrafınız galeriye eklenecektir.'
                    : 'Duyurunuz tüm kullanıcılara gösterilecektir.'}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
