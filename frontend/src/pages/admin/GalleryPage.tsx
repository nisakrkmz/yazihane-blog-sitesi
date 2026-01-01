import React, { useEffect, useState } from 'react';
import { Card } from '../../components/shared/Card';
import { Button } from '../../components/shared/Button';
import { Trash2, Plus, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { galleryService } from '../../services/gallery';
import { GalleryImage } from '../../types';
import { toast } from 'react-hot-toast';

export const GalleryPage: React.FC = () => {
    const [images, setImages] = useState<GalleryImage[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchImages = async () => {
        setLoading(true);
        try {
            const data = await galleryService.list();
            setImages(data);
        } catch (error) {
            toast.error('Galeri yüklenirken hata oluştu');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchImages();
    }, []);

    const handleDelete = async (id: string | number) => {
        if (!confirm('Bu görseli silmek istediğinize emin misiniz?')) return;
        try {
            await galleryService.remove(id);
            toast.success('Görsel silindi');
            setImages(images.filter(img => img.id !== id));
        } catch (error) {
            toast.error('Silme işlemi başarısız');
        }
    };

    return (
        <div className="p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Galeri Yönetimi</h1>
                    <p className="text-gray-600 dark:text-gray-400">Yüklü fotoğrafları görüntüleyin ve yönetin</p>
                </div>
                <Link to="/admin/gallery/create">
                    <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                        <Plus className="w-4 h-4 mr-2" /> Yeni Fotoğraf Ekle
                    </Button>
                </Link>
            </div>

            <Card className="p-6">
                {loading ? (
                    <div className="text-center py-10 text-gray-500">Yükleniyor...</div>
                ) : images.length === 0 ? (
                    <div className="text-center py-10 text-gray-500 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        Henüz hiç fotoğraf yüklenmemiş.
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {images.map((img) => (
                            <div key={img.id} className="group relative border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-800">
                                <div className="aspect-square relative">
                                    <img
                                        src={`http://localhost:5000${img.imageUrl}`}
                                        alt={img.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                        <button
                                            onClick={() => handleDelete(img.id)}
                                            className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                                            title="Sil"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                                <div className="p-2">
                                    <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate" title={img.title}>
                                        {img.title}
                                    </h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                        {new Date(img.createdAt).toLocaleDateString('tr-TR')}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </Card>
        </div>
    );
};
