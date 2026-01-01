import React, { useState, useEffect } from 'react';
import { useAnnouncements } from '../../hooks/useAnnouncements';
import { Card } from '../../components/shared/Card';
import { Button } from '../../components/shared/Button';
import { Plus, Trash2, Edit, Pin, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { resolveImageUrl } from '../../utils/resolveAssetUrl';

export const AnnouncementsPage: React.FC = () => {
    const { announcements, loading, fetchAnnouncements, addAnnouncement, updateAnnouncement, removeAnnouncement } = useAnnouncements();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        isPublished: false,
        pinned: false,
        file: null as File | null
    });
    const navigate = useNavigate();

    useEffect(() => {
        fetchAnnouncements(true); // Fetch as admin
    }, [fetchAnnouncements]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await addAnnouncement({
                title: formData.title,
                content: formData.content,
                file: formData.file || undefined,
                isPublished: formData.isPublished,
                pinned: formData.pinned
            });
            setIsEditing(false);
            setFormData({ title: '', content: '', isPublished: false, pinned: false, file: null });
        } catch (error: any) {
            console.error('[AnnouncementsPage] Error creating announcement:', error);
            toast.error(error.message || 'Duyuru oluşturulurken bir hata oluştu');
        }
        fetchAnnouncements(true);
    };

    const handleTogglePublish = async (ann: any) => {
        try {
            await updateAnnouncement(ann.id, {
                isPublished: ann.status !== 'published'
            });
        } catch (error: any) {
            console.error('[AnnouncementsPage] Error updating announcement:', error);
            toast.error(error.message || 'Duyuru güncellenirken bir hata oluştu');
        }
    };

    const handleTogglePinned = async (ann: any) => {
        try {
            await updateAnnouncement(ann.id, {
                pinned: !ann.pinned
            });
        } catch (error: any) {
            console.error('[AnnouncementsPage] Error updating announcement:', error);
            toast.error(error.message || 'Duyuru güncellenirken bir hata oluştu');
        }
    };

    const handleDelete = async (id: string | number) => {
        if (confirm('Bu duyuruyu silmek istediğinize emin misiniz?')) {
            try {
                await removeAnnouncement(id);
                toast.success('Duyuru silindi');
            } catch (error: any) {
                toast.error(error.message || 'Duyuru silinirken bir hata oluştu');
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Duyuru Yönetimi</h1>
                <Button onClick={() => navigate('/admin/announcements/create')}>
                    <Plus className="w-4 h-4 mr-2" />
                    Yeni Duyuru
                </Button>
            </div>

            {isEditing && (
                <Card className="p-6 transition-all animate-in fade-in slide-in-from-top-4">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Başlık</label>
                            <input
                                type="text"
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm p-2 border"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">İçerik</label>
                            <textarea
                                required
                                rows={4}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm p-2 border"
                                value={formData.content}
                                onChange={e => setFormData({ ...formData, content: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Görsel (Opsiyonel)</label>
                            <input
                                type="file"
                                accept="image/*"
                                className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
                                onChange={e => {
                                    const file = e.target.files?.[0] || null;
                                    setFormData({ ...formData, file });
                                }}
                            />
                            {formData.file && (
                                <p className="mt-1 text-sm text-gray-500">Seçilen dosya: {formData.file.name}</p>
                            )}
                        </div>
                        <div className="flex gap-6">
                            <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    checked={formData.isPublished}
                                    onChange={e => setFormData({ ...formData, isPublished: e.target.checked })}
                                    className="rounded text-orange-600 focus:ring-orange-500"
                                />
                                <span className="text-sm font-medium text-gray-700">Yayınla</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    checked={formData.pinned}
                                    onChange={e => setFormData({ ...formData, pinned: e.target.checked })}
                                    className="rounded text-orange-600 focus:ring-orange-500"
                                />
                                <span className="text-sm font-medium text-gray-700">Sabitle</span>
                            </label>
                        </div>
                        <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setIsEditing(false)} type="button">İptal</Button>
                            <Button type="submit">Kaydet</Button>
                        </div>
                    </form>
                </Card>
            )}

            <div className="grid gap-4">
                {loading ? (
                    <p>Yükleniyor...</p>
                ) : announcements.length === 0 ? (
                    <p className="text-gray-500">Henüz duyuru yok.</p>
                ) : (
                    announcements.map(ann => (
                        <Card key={ann.id} className="p-4 flex justify-between items-start">
                            <div className="flex gap-4">
                                {ann.imageUrl && (
                                    <img src={resolveImageUrl(ann.imageUrl)} alt="" className="w-16 h-16 object-cover rounded" />
                                )}
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-lg">{ann.title}</h3>
                                        {ann.pinned && <Pin className="w-4 h-4 text-orange-500 fill-orange-500" />}
                                        <span className={`px-2 py-0.5 rounded text-xs ${ann.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {ann.status === 'published' ? 'Yayında' : 'Taslak'}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 text-sm mt-1 line-clamp-2">{ann.content}</p>
                                    <p className="text-gray-400 text-xs mt-2">
                                        {new Date(ann.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="text-gray-500 hover:text-orange-500"
                                    onClick={() => navigate(`/admin/announcements/${ann.id}/edit`, { state: { announcement: ann } })}
                                    title="Düzenle"
                                >
                                    <Edit className="w-4 h-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className={ann.pinned ? "text-orange-500 hover:text-orange-600" : "text-gray-500 hover:text-orange-500"}
                                    onClick={() => handleTogglePinned(ann)}
                                    title={ann.pinned ? 'Sabiti kaldır' : 'Sabitle'}
                                >
                                    <Pin className={`w-4 h-4 ${ann.pinned ? 'fill-orange-500' : ''}`} />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className={ann.status === 'published' ? "text-gray-500 hover:text-orange-500" : "text-gray-500 hover:text-green-500"}
                                    onClick={() => handleTogglePublish(ann)}
                                    title={ann.status === 'published' ? 'Yayından Kaldır' : 'Yayınla'}
                                >
                                    {ann.status === 'published' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </Button>
                                <Button variant="outline" size="sm" className="text-gray-500 hover:text-red-500" onClick={() => handleDelete(ann.id)}>
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
};
