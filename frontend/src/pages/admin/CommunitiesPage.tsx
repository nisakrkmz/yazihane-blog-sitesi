import React, { useEffect, useState } from 'react';
import { Card } from '../../components/shared/Card';
import { Button } from '../../components/shared/Button';
import { Search, Check, X, Trash2, Shield, Users } from 'lucide-react';
import { communityService } from '../../services/community';
import { Community } from '../../types';
import { toast } from 'react-hot-toast';

export const CommunitiesPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected'>('pending');
    const [communities, setCommunities] = useState<Community[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchCommunities = async () => {
        setLoading(true);
        try {
            const data = await communityService.adminList(activeTab);
            setCommunities(data);
        } catch (error) {
            toast.error('Topluluklar yüklenirken bir hata oluştu');
            console.error(error);
            setCommunities([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCommunities();
    }, [activeTab]);

    const handleApprove = async (id: string) => {
        if (!confirm('Bu topluluğu onaylamak istediğinize emin misiniz?')) return;
        try {
            await communityService.approve(Number(id));
            toast.success('Topluluk onaylandı');
            fetchCommunities();
        } catch (error) {
            toast.error('Onaylama başarısız oldu');
        }
    };

    const handleReject = async (id: string) => {
        if (!confirm('Bu topluluğu reddetmek istediğinize emin misiniz?')) return;
        try {
            await communityService.reject(Number(id));
            toast.success('Topluluk reddedildi');
            fetchCommunities();
        } catch (error) {
            toast.error('Reddetme başarısız oldu');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Bu topluluğu silmek istediğinize emin misiniz? Bu işlem geri alınamaz!')) return;
        try {
            await communityService.delete(Number(id));
            toast.success('Topluluk silindi');
            fetchCommunities();
        } catch (error) {
            toast.error('Silme başarısız oldu');
        }
    };

    const filteredCommunities = communities.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Topluluk Yönetimi</h1>
                    <p className="text-gray-600 dark:text-gray-400">Topluluk taleplerini ve mevcut toplulukları yönetin</p>
                </div>
            </div>

            <Card className="p-6">
                {/* Tabs */}
                <div className="flex items-center gap-4 mb-6 border-b border-gray-200 dark:border-gray-700 pb-2">
                    <button
                        onClick={() => setActiveTab('pending')}
                        className={`text-sm font-medium pb-2 -mb-2.5 transition-colors ${activeTab === 'pending'
                                ? 'text-orange-600 border-b-2 border-orange-600'
                                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                            }`}
                    >
                        Onay Bekleyenler
                    </button>
                    <button
                        onClick={() => setActiveTab('approved')}
                        className={`text-sm font-medium pb-2 -mb-2.5 transition-colors ${activeTab === 'approved'
                                ? 'text-orange-600 border-b-2 border-orange-600'
                                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                            }`}
                    >
                        Aktif Topluluklar
                    </button>
                    <button
                        onClick={() => setActiveTab('rejected')}
                        className={`text-sm font-medium pb-2 -mb-2.5 transition-colors ${activeTab === 'rejected'
                                ? 'text-orange-600 border-b-2 border-orange-600'
                                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                            }`}
                    >
                        Reddedilenler
                    </button>
                </div>

                {/* Search */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Topluluk ara..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none transition-colors"
                        />
                    </div>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="text-center py-10 text-gray-500">Yükleniyor...</div>
                ) : filteredCommunities.length === 0 ? (
                    <div className="text-center py-10 text-gray-500 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        Bu kategoride topluluk bulunamadı.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {filteredCommunities.map((community) => (
                            <div key={community.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center gap-4 bg-white dark:bg-gray-800">
                                {community.imageUrl ? (
                                    <img src={`http://localhost:5000${community.imageUrl}`} alt={community.name} className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                                ) : (
                                    <div className="w-16 h-16 rounded-lg bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center text-orange-600 dark:text-orange-400">
                                        <Users className="w-8 h-8" />
                                    </div>
                                )}

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate">{community.name}</h3>
                                        {activeTab === 'pending' && <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full dark:bg-yellow-900/30 dark:text-yellow-300">Bekliyor</span>}
                                        {activeTab === 'approved' && <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full dark:bg-green-900/30 dark:text-green-300">Aktif</span>}
                                        {activeTab === 'rejected' && <span className="bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded-full dark:bg-red-900/30 dark:text-red-300">Reddedildi</span>}
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{community.description}</p>
                                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                                        <span>Üye: {community.membersCount}</span>
                                        {community.creator && <span>Oluşturan: @{community.creator.username}</span>}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 mt-4 md:mt-0 w-full md:w-auto">
                                    {activeTab === 'pending' && (
                                        <>
                                            <Button size="sm" onClick={() => handleApprove(community.id)} className="bg-green-600 hover:bg-green-700 text-white flex-1 md:flex-none">
                                                <Check className="w-4 h-4 mr-1" /> Onayla
                                            </Button>
                                            <Button size="sm" variant="outline" onClick={() => handleReject(community.id)} className="text-red-600 border-red-200 hover:bg-red-50 flex-1 md:flex-none">
                                                <X className="w-4 h-4 mr-1" /> Reddet
                                            </Button>
                                        </>
                                    )}
                                    {activeTab !== 'pending' && (
                                        <Button size="sm" variant="outline" onClick={() => handleDelete(community.id)} className="text-gray-500 border-gray-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 ml-auto md:ml-0">
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </Card>
        </div>
    );
};
