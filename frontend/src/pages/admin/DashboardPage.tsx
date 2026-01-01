import React, { useEffect, useState } from 'react';
import { adminService, type DashboardStats } from '../../services/admin';
import { Card } from '../../components/shared/Card';
import {
  Users,
  FileText,
  MessageSquare,
  Bell,
  Users as CommunitiesIcon,
  Image as ImageIcon,
  Heart,
  TrendingUp,
  Clock,
  UserCheck,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await adminService.getDashboardStats();
        setStats(data);
      } catch (error) {
        toast.error('İstatistikler yüklenemedi');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="p-6">
        <Card className="p-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">İstatistikler yüklenemedi</p>
        </Card>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Toplam Kullanıcı',
      value: stats.stats.totalUsers,
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%',
    },
    {
      title: 'Toplam Yazı',
      value: stats.stats.totalPosts,
      icon: FileText,
      color: 'bg-green-500',
      change: '+8%',
    },
    {
      title: 'Toplam Yorum',
      value: stats.stats.totalComments,
      icon: MessageSquare,
      color: 'bg-purple-500',
      change: '+15%',
    },
    {
      title: 'Toplam Beğeni',
      value: stats.stats.totalLikes,
      icon: Heart,
      color: 'bg-red-500',
      change: '+23%',
    },
    {
      title: 'Topluluklar',
      value: stats.stats.totalCommunities,
      icon: CommunitiesIcon,
      color: 'bg-orange-500',
      change: '+5%',
    },
    {
      title: 'Galeri Görselleri',
      value: stats.stats.totalGalleryImages,
      icon: ImageIcon,
      color: 'bg-pink-500',
      change: '+10%',
    },
    {
      title: 'Yayınlanmış Duyurular',
      value: stats.stats.totalAnnouncements,
      icon: Bell,
      color: 'bg-yellow-500',
      change: '+3%',
    },
    {
      title: 'Onay Bekleyen',
      value: stats.stats.pendingAnnouncements,
      icon: Clock,
      color: 'bg-indigo-500',
      change: null,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Kontrol Paneli</h1>
        <p className="text-gray-600 dark:text-gray-400">Sistem genel bakış ve istatistikler</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                  {stat.change && (
                    <p className="text-sm text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {stat.change}
                    </p>
                  )}
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Role Stats */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Kullanıcı Rolleri</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <UserCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="font-semibold text-gray-900 dark:text-white">Admin</span>
            </div>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {stats.stats.usersByRole.admin}
            </p>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <UserCheck className="w-5 h-5 text-green-600 dark:text-green-400" />
              <span className="font-semibold text-gray-900 dark:text-white">Editör</span>
            </div>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              {stats.stats.usersByRole.editor}
            </p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <span className="font-semibold text-gray-900 dark:text-white">Kullanıcı</span>
            </div>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {stats.stats.usersByRole.user}
            </p>
          </div>
        </div>
      </Card>

      {/* Recent Posts & Users */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Posts */}
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Son Yazılar</h2>
          <div className="space-y-4">
            {stats.recentPosts.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                Henüz yazı yok
              </p>
            ) : (
              stats.recentPosts.map((post: any) => (
                <div
                  key={post.id}
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1 line-clamp-1">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>{post.User?.username || 'Bilinmeyen'}</span>
                    <span>•</span>
                    <span>{new Date(post.createdAt).toLocaleDateString('tr-TR')}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Recent Users */}
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Son Kullanıcılar</h2>
          <div className="space-y-4">
            {stats.recentUsers.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                Henüz kullanıcı yok
              </p>
            ) : (
              stats.recentUsers.map((user: any) => (
                <div
                  key={user.id}
                  className="flex items-center gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold">
                    {user.username[0]?.toUpperCase() || 'U'}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 dark:text-white">{user.username}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                  </div>
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300">
                    {user.role}
                  </span>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
