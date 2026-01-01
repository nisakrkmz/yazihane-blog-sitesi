import React, { useEffect, useState } from 'react';
import { postService } from '../../services/post';
import { Post } from '../../types';
import { Card } from '../../components/shared/Card';
import { FileText, Clock, CheckCircle, ArrowRight, Activity, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await postService.list();
      setPosts(data);
    } catch (error) {
      console.error('Failed to load posts', error);
    } finally {
      setLoading(false);
    }
  };

  const pendingCount = posts.filter(p => p.status === 'pending').length;
  const publishedCount = posts.filter(p => p.status === 'published').length;
  const todayPublishedCount = posts.filter(p => p.status === 'published' && new Date(p.createdAt).toDateString() === new Date().toDateString()).length;

  const recentPendingPosts = posts
    .filter(p => p.status === 'pending')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const StatCard = ({ title, value, icon: Icon, color, subtext }: any) => (
    <Card className="p-6 border-l-4" style={{ borderLeftColor: color }}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</h3>
          {subtext && <p className="text-xs text-gray-400 mt-1">{subtext}</p>}
        </div>
        <div className={`p-3 rounded-lg bg-opacity-10`} style={{ backgroundColor: `${color}20` }}>
          <Icon className="w-6 h-6" style={{ color: color }} />
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Genel Bakış</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">İçerik durumunu ve bekleyen işleri takip edin</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Bekleyen İncelemeler"
          value={pendingCount}
          icon={Clock}
          color="#f59e0b" // Orange/Amber
          subtext="Onay bekleyen içerik sayısı"
        />
        <StatCard
          title="Yayındaki İçerikler"
          value={publishedCount}
          icon={CheckCircle}
          color="#10b981" // Green
          subtext="Toplam yayınlanmış içerik"
        />
        <StatCard
          title="Bugün Yayınlanan"
          value={todayPublishedCount}
          icon={TrendingUp}
          color="#3b82f6" // Blue
          subtext="Son 24 saatteki aktivite"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-orange-600" />
              Son Bekleyen İçerikler
            </h2>
            <Link to="/editor/posts" className="text-sm font-medium text-orange-600 hover:text-orange-700 flex items-center gap-1">
              Tümünü Gör <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <Card className="overflow-hidden">
            {loading ? (
              <div className="p-8 text-center text-gray-500">Yükleniyor...</div>
            ) : recentPendingPosts.length === 0 ? (
              <div className="p-8 text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Her şey yolunda!</h3>
                <p className="text-gray-500">Bekleyen inceleme bulunmuyor.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {recentPendingPosts.map((post) => (
                  <Link
                    to={`/posts/${post.slug}`}
                    target="_blank"
                    key={post.id}
                    className="block p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg group-hover:bg-orange-200 dark:group-hover:bg-orange-900/50 transition-colors">
                          <FileText className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors">
                            {post.title}
                          </h4>
                          <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                            <span className='flex items-center gap-1'>
                              {post.User?.username}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {new Date(post.createdAt).toLocaleDateString('tr-TR')}
                            </span>
                          </div>
                        </div>
                      </div>
                      <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-medium dark:bg-orange-900/30 dark:text-orange-400">
                        İncele
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Quick Tips / Sidebar */}
        <div className="space-y-6">
          <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <h3 className="text-lg font-bold mb-2">Editör Rehberi</h3>
            <p className="text-blue-100 text-sm mb-4">
              İyi bir içerik incelemesi için dikkat etmeniz gerekenler:
            </p>
            <ul className="text-sm space-y-2 text-blue-50">
              <li className="flex items-center gap-2">• İmla ve yazım kuralları</li>
              <li className="flex items-center gap-2">• Görsel kalitesi ve telif</li>
              <li className="flex items-center gap-2">• Nefret söylemi kontrolü</li>
              <li className="flex items-center gap-2">• Kategori uyumu</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};
