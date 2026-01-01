import React, { lazy } from 'react';
import { useNavigate, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { ShieldCheck, LayoutDashboard, Users, FileText, Users as CommunitiesIcon, LogOut, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

// Lazy load pages
const AdminDashboardPage = lazy(() => import('../pages/admin/DashboardPage').then(m => ({ default: m.DashboardPage })));
const AdminUsersPage = lazy(() => import('../pages/admin/UsersPage').then(m => ({ default: m.UsersPage })));
const AdminPostsPage = lazy(() => import('../pages/admin/PostsPage').then(m => ({ default: m.PostsPage })));
const AdminCommunitiesPage = lazy(() => import('../pages/admin/CommunitiesPage').then(m => ({ default: m.CommunitiesPage })));
const AdminCreateContentPage = lazy(() => import('../pages/admin/CreateContentPage').then(m => ({ default: m.CreateContentPage }))); // Deprecated, keeping for safety if needed or can be removed
const AdminCreateAnnouncementPage = lazy(() => import('../pages/admin/CreateAnnouncementPage').then(m => ({ default: m.CreateAnnouncementPage })));
const AdminCreateGalleryPhotoPage = lazy(() => import('../pages/admin/CreateGalleryPhotoPage').then(m => ({ default: m.CreateGalleryPhotoPage })));
const AdminAnnouncementsPage = lazy(() => import('../pages/admin/AnnouncementsPage').then(m => ({ default: m.AnnouncementsPage })));
const AdminGalleryPage = lazy(() => import('../pages/admin/GalleryPage').then(m => ({ default: m.GalleryPage })));

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = async () => {
        await logout();
        navigate('/', { replace: true });
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };

    const adminMenuItems = [
        { path: '/admin/dashboard', label: 'Kontrol Paneli', icon: LayoutDashboard },
        { path: '/admin/announcements', label: 'Duyurular', icon: FileText },

        // { path: '/admin/create', label: 'İçerik Oluştur', icon: FileText },
        { path: '/admin/users', label: 'Kullanıcılar', icon: Users },
        { path: '/admin/posts', label: 'Yazılar', icon: FileText },
        { path: '/admin/communities', label: 'Topluluklar', icon: CommunitiesIcon },
        { path: '/admin/gallery', label: 'Galeri', icon: ImageIcon },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
            <aside className="w-64 bg-white dark:bg-gray-800 border-r dark:border-gray-700">
                <div className="p-4 border-b dark:border-gray-700">
                    <h2 className="font-bold text-xl flex items-center gap-2">
                        <ShieldCheck className="w-6 h-6 text-orange-600" />
                        Yönetim Paneli
                    </h2>
                </div>
                <nav className="p-4 flex flex-col h-[calc(100%-80px)] justify-between">
                    <div className="space-y-1">
                        {adminMenuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname.startsWith(item.path);
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors ${isActive
                                        ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300'
                                        : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                                        }`}
                                >
                                    <Icon className="w-5 h-5" />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 mt-4"
                    >
                        <LogOut className="w-5 h-5" />
                        Çıkış Yap
                    </button>
                </nav>
            </aside>
            <main className="flex-grow p-6">{children}</main>
        </div>
    );
};

export const AdminRoutes = () => {
    return (
        <AdminLayout>
            <Routes>
                <Route path="/" element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="announcements" element={<AdminAnnouncementsPage />} />
                <Route path="announcements/create" element={<AdminCreateAnnouncementPage />} />
                <Route path="announcements/:id/edit" element={<AdminCreateAnnouncementPage />} />
                {/* <Route path="create" element={<AdminCreateContentPage />} /> */}
                <Route path="gallery/create" element={<AdminCreateGalleryPhotoPage />} />
                <Route path="users" element={<AdminUsersPage />} />
                <Route path="posts" element={<AdminPostsPage />} />
                <Route path="communities" element={<AdminCommunitiesPage />} />
                <Route path="gallery" element={<AdminGalleryPage />} />
            </Routes>
        </AdminLayout>
    );
};
