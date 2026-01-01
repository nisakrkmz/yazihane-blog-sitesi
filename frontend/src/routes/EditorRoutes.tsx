import React, { lazy } from 'react';
import { Routes, Route, Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LayoutDashboard, FileText, Settings, LogOut, User, Users as CommunitiesIcon } from 'lucide-react';

// Lazy load pages
const EditorDashboardPage = lazy(() => import('../pages/editor/DashboardPage').then(m => ({ default: m.DashboardPage })));
const EditorPostsPage = lazy(() => import('../pages/editor/PostsPage').then(m => ({ default: m.PostsPage })));
const EditorSettingsPage = lazy(() => import('../pages/editor/SettingsPage').then(m => ({ default: m.SettingsPage })));
const EditorCommunitiesPage = lazy(() => import('../pages/admin/CommunitiesPage').then(m => ({ default: m.CommunitiesPage })));
const PostDetailPage = lazy(() => import('../pages/PostDetailPage').then(m => ({ default: m.PostDetailPage })));

const EditorLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { logout, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <FileText className="w-6 h-6 text-orange-600 dark:text-orange-500" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-red-600">
              Editor Panel
            </span>
          </Link>
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          <div className="space-y-1">
            <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Menu</p>
            <Link
              to="/editor/dashboard"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/editor/dashboard')
                ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400 font-medium'
                : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700/50'
                }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              Dashboard
            </Link>
            <Link
              to="/editor/posts"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/editor/posts')
                ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400 font-medium'
                : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700/50'
                }`}
            >
              <FileText className="w-5 h-5" />
              İçerik İnceleme
            </Link>
            <Link
              to="/editor/communities"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/editor/communities')
                ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400 font-medium'
                : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700/50'
                }`}
            >
              <CommunitiesIcon className="w-5 h-5" />
              Topluluklar
            </Link>
          </div>

          <div className="mt-8 space-y-1">
            <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Hesap</p>
            <Link
              to="/editor/settings"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/editor/settings')
                ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400 font-medium'
                : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700/50'
                }`}
            >
              <Settings className="w-5 h-5" />
              Ayarlar
            </Link>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
              <User className="w-5 h-5 text-gray-500" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user?.username}</p>
              <p className="text-xs text-gray-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

export const EditorRoutes = () => {
  return (
    <EditorLayout>
      <Routes>
        <Route path="/" element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<EditorDashboardPage />} />
        <Route path="posts" element={<EditorPostsPage />} />
        <Route path="posts/:slug/edit" element={<PostDetailPage />} />
        <Route path="communities" element={<EditorCommunitiesPage />} />
        <Route path="settings" element={<EditorSettingsPage />} />
      </Routes>
    </EditorLayout>
  );
};
