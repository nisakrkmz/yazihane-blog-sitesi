import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  TrendingUp,
  Users,
  MessageSquare,
  Plus,
  Search,
  User,
  Settings,
  LogOut,
  Bell,
  Bookmark,
  Edit3,
  Calendar,
  Award,
  Eye
} from 'lucide-react';

// Components
import { PostCard } from '../../features/post/PostCard';
import { CommunityCard } from '../../features/community/CommunityCard';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';
import { Card } from '../../shared/Card';

// Hooks
import { usePosts } from '../../../hooks/usePosts';
import { useCommunities } from '../../../hooks/useCommunities';
import { useAuth } from '../../../hooks/useAuth';

// Types
import type { Post } from '../../../types';

interface MainContentProps {
  posts: Post[];
  loading: boolean;
  sortBy: 'latest' | 'popular' | 'trending';
  handleSortChange: (newSortBy: 'latest' | 'popular' | 'trending') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const MainContent: React.FC<MainContentProps> = ({
  posts,
  loading,
  sortBy,
  handleSortChange,
  searchQuery,
  setSearchQuery,
}) => {
  const { user, logout } = useAuth();
  const { communities, loading: communitiesLoading } = useCommunities();
  const navigate = useNavigate()

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 lg:gap-8">

        {/* User Profile Sidebar - Mobile: Top, Desktop: Left */}
        <div className="xl:col-span-1 order-1 xl:order-1">
          {user ? (
            <Card className="p-6 bg-gradient-to-br from-white to-orange-50 border border-orange-200 sticky top-6">
              {/* User Info */}
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-xl lg:text-2xl shadow-lg">
                    {user?.username?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mt-3">{user?.username || user?.email?.split('@')[0]}</h3>
                <p className="text-gray-600 text-sm">{user?.email}</p>

                {/* User Stats/Menu - simplified for brevity in this view */}
                <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-orange-200">
                  <div className="text-center">
                    <p className="text-lg font-bold text-orange-600">12</p>
                    <p className="text-xs text-gray-600">Yazı</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-green-600">48</p>
                    <p className="text-xs text-gray-600">Takipçi</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-blue-600">23</p>
                    <p className="text-xs text-gray-600">Takip</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <Link to="/profile">
                  <Button variant="outline" size="sm" className="w-full justify-start text-left border-orange-300 hover:bg-orange-50">
                    <User className="w-4 h-4 mr-2" />
                    Profilim
                  </Button>
                </Link>
                <Link to="/bookmarks">
                  <Button variant="outline" size="sm" className="w-full justify-start text-left border-orange-300 hover:bg-orange-50">
                    <Bookmark className="w-4 h-4 mr-2" />
                    Kaydedilenler
                  </Button>
                </Link>
                <Link to="/settings">
                  <Button variant="outline" size="sm" className="w-full justify-start text-left border-orange-300 hover:bg-orange-50">
                    <Settings className="w-4 h-4 mr-2" />
                    Ayarlar
                  </Button>
                </Link>
              </div>

              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="w-full justify-start text-red-600 border-red-300 hover:bg-red-50 hover:border-red-400"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Çıkış Yap
              </Button>
            </Card>
          ) : (
            <Card className="p-6 bg-gradient-to-br from-white to-orange-50 border border-orange-200 sticky top-6 text-center">
              <h3 className="font-bold text-gray-900 text-lg mb-2">Aramıza Katılın!</h3>
              <p className="text-gray-600 text-sm mb-4">Topluluğun bir parçası olun ve deneyimlerinizi paylaşın.</p>
              <div className="space-y-3">
                <Link to="/register">
                  <Button className="w-full bg-orange-600 hover:bg-orange-700">Kayıt Ol</Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" className="w-full border-orange-300">Giriş Yap</Button>
                </Link>
              </div>
            </Card>
          )}
        </div>

        {/* Main Feed */}
        <div className="xl:col-span-2 order-3 xl:order-2">
          {/* Search & Filter */}
          <Card className="p-4 lg:p-6 mb-6 bg-white border-orange-200">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Yazılarda ara..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="pl-10 border-orange-300 focus:border-orange-500"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
                <Button
                  variant={sortBy === 'trending' ? 'primary' : 'outline'}
                  onClick={() => handleSortChange('trending')}
                  size="sm"
                  className={sortBy === 'trending' ? 'bg-orange-600 hover:bg-orange-700' : 'border-orange-300 hover:bg-orange-50'}
                >
                  <TrendingUp className="w-4 h-4 mr-1" /> Trend
                </Button>
                <Button
                  variant={sortBy === 'latest' ? 'primary' : 'outline'}
                  onClick={() => handleSortChange('latest')}
                  size="sm"
                  className={sortBy === 'latest' ? 'bg-orange-600 hover:bg-orange-700' : 'border-orange-300 hover:bg-orange-50'}
                >
                  <Calendar className="w-4 h-4 mr-1" /> Yeni
                </Button>
                <Button
                  variant={sortBy === 'popular' ? 'primary' : 'outline'}
                  onClick={() => handleSortChange('popular')}
                  size="sm"
                  className={sortBy === 'popular' ? 'bg-orange-600 hover:bg-orange-700' : 'border-orange-300 hover:bg-orange-50'}
                >
                  <Award className="w-4 h-4 mr-1" /> Popüler
                </Button>
              </div>
            </div>
          </Card>

          {/* Posts Feed */}
          <div className="space-y-6">
            {loading ? (
              <div className="space-y-6">
                {[...Array(3)].map((_, i) => (
                  <Card key={i} className="p-6 animate-pulse">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0"></div>
                      <div className="flex-1 space-y-3">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                        <div className="h-20 bg-gray-200 rounded"></div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : posts.length > 0 ? (
              posts.map(post => <PostCard key={post.id} post={post} />)
            ) : (
              <Card className="text-center py-12 lg:py-16 bg-gradient-to-br from-white to-orange-50">
                <MessageSquare className="w-16 h-16 lg:w-20 lg:h-20 text-orange-300 mx-auto mb-4" />
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">Henüz yazı bulunamadı</h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  {searchQuery ? 'Arama terimlerinizi değiştirmeyi deneyin.' : 'İlk yazıyı siz paylaşın!'}
                </p>
                <Link to="/create">
                  <Button className="bg-orange-600 hover:bg-orange-700">
                    <Plus className="w-4 h-4 mr-2" /> Yazı Oluştur
                  </Button>
                </Link>
              </Card>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="xl:col-span-1 order-2 xl:order-3">
          <div className="space-y-6 sticky top-6">
            {/* Popular Communities */}
            <Card className="p-6 bg-gradient-to-br from-white to-green-50 border border-green-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-green-600" />
                Popüler Topluluklar
              </h3>
              {communitiesLoading ? (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="animate-pulse flex gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {communities.slice(0, 5).map(c => (
                    <CommunityCard key={c.id} community={c} compact />
                  ))}
                </div>
              )}
              <Link to="/communities" className="block mt-4">
                <Button variant="outline" size="sm" className="w-full border-green-300 hover:bg-green-50">
                  <Eye className="w-4 h-4 mr-2" />
                  Tümünü Gör
                </Button>
              </Link>
            </Card>

            {/* Quick Stats - Only for Users */}
            {user && (
              <Card className="p-6 bg-gradient-to-br from-white to-blue-50 border border-blue-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Bu Hafta</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Okuduğunuz yazı</span>
                    <span className="font-bold text-blue-600">24</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Beğeni aldı</span>
                    <span className="font-bold text-red-500">156</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Yorum yaptı</span>
                    <span className="font-bold text-green-600">12</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Yeni takipçi</span>
                    <span className="font-bold text-purple-600">8</span>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
