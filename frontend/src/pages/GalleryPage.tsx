
import React, { useEffect } from 'react';
import { useGallery } from '../hooks/useGallery';
import { GallerySection } from '../components/pages/home/GallerySection';
import { useAuth } from '../hooks/useAuth';

export const GalleryPage: React.FC = () => {
  const { images, loading, fetchImages, addImage } = useGallery();
  const { user } = useAuth();

  // Sadece admin resim ekleyebilir
  const canManageGallery = !!user && user.role === 'admin';

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="bg-orange-600 text-white py-12 mb-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Galeri</h1>
          <p className="text-orange-100 text-lg">Topluluğumuzdan en özel kareler.</p>
        </div>
      </div>

      <GallerySection
        images={images}
        loading={loading}
        canManage={canManageGallery}
        onAddImage={async (payload) => {
          await addImage({ ...payload, description: '', postId: null })
        }}
      />
    </div>
  );
};
