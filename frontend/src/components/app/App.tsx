import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { fetchCsrfToken } from '../../services/api';

// Layouts and Route Handlers
import { Layout } from './Layout';
import { ProtectedRoute } from './ProtectedRoute';
// UserRoutes unused, replaced by flattened routes
const EditorRoutes = lazy(() => import('../../routes/EditorRoutes').then(m => ({ default: m.EditorRoutes })));
const AdminRoutes = lazy(() => import('../../routes/AdminRoutes').then(m => ({ default: m.AdminRoutes })));

// Public Pages
const HomePage = lazy(() => import('../../pages/HomePage').then(m => ({ default: m.HomePage })));
const LoginPage = lazy(() => import('../../pages/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('../../pages/RegisterPage').then(m => ({ default: m.RegisterPage })));
const CommunitiesPage = lazy(() => import('../../pages/CommunitiesPage').then(m => ({ default: m.CommunitiesPage })));
const PostDetailPage = lazy(() => import('../../pages/PostDetailPage').then(m => ({ default: m.PostDetailPage })));
const GalleryPage = lazy(() => import('../../pages/GalleryPage').then(m => ({ default: m.GalleryPage })));
const AboutPage = lazy(() => import('../../pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('../../pages/ContactPage').then(m => ({ default: m.ContactPage })));
const TermsPage = lazy(() => import('../../pages/TermsPage').then(m => ({ default: m.TermsPage })));
const PrivacyPage = lazy(() => import('../../pages/PrivacyPage').then(m => ({ default: m.PrivacyPage })));
const SiteMapPage = lazy(() => import('../../pages/SiteMapPage').then(m => ({ default: m.SiteMapPage })));
const AnnouncementDetailPage = lazy(() => import('../../pages/AnnouncementDetailPage').then(m => ({ default: m.AnnouncementDetailPage })));
const NotFoundPage = lazy(() => import('../../pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

export const App: React.FC = () => {
  useEffect(() => {
    fetchCsrfToken();
  }, []);

  return (
    <Router>
      <Suspense fallback={<div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-gray-900">Yükleniyor...</div>}>
        <Routes>
          {/* Main Layout Routes (Public & Authenticated User) */}
          <Route element={<Layout />}>
            {/* Public Pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/communities" element={<CommunitiesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/site-map" element={<SiteMapPage />} />
            <Route path="/announcements/:slug" element={<AnnouncementDetailPage />} />
            <Route path="/posts/:slug" element={<PostDetailPage />} />

            {/* Authenticated User Pages (Wrapped in Layout so they have Navbar) */}
            <Route path="/profile" element={
              <ProtectedRoute roles={['user', 'editor', 'admin']}>
                <Suspense fallback={<div>Yükleniyor...</div>}>
                  {React.createElement(lazy(() => import('../../pages/UserProfilePage').then(m => ({ default: m.UserProfilePage }))))}
                </Suspense>
              </ProtectedRoute>
            } />
            <Route path="/bookmarks" element={
              <ProtectedRoute roles={['user', 'editor', 'admin']}>
                <Suspense fallback={<div>Yükleniyor...</div>}>
                  {React.createElement(lazy(() => import('../../pages/BookmarksPage').then(m => ({ default: m.BookmarksPage }))))}
                </Suspense>
              </ProtectedRoute>
            } />
            <Route path="/settings" element={
              <ProtectedRoute roles={['user', 'editor', 'admin']}>
                <Suspense fallback={<div>Yükleniyor...</div>}>
                  {React.createElement(lazy(() => import('../../pages/SettingsPage').then(m => ({ default: m.SettingsPage }))))}
                </Suspense>
              </ProtectedRoute>
            } />

            <Route path="/create" element={
              <ProtectedRoute roles={['user']}>
                <Suspense fallback={<div>Yükleniyor...</div>}>
                  {React.createElement(lazy(() => import('../../pages/CreatePostPage').then(m => ({ default: m.CreatePostPage }))))}
                </Suspense>
              </ProtectedRoute>
            } />
            <Route path="/communities/request" element={
              <ProtectedRoute roles={['user']}>
                <Suspense fallback={<div>Yükleniyor...</div>}>
                  {React.createElement(lazy(() => import('../../pages/CreateCommunityRequestPage').then(m => ({ default: m.CreateCommunityRequestPage }))))}
                </Suspense>
              </ProtectedRoute>
            } />
            <Route path="/me/*" element={
              <ProtectedRoute roles={['user']}>
                <Routes>
                  <Route path="/" element={<Navigate to="posts" replace />} />
                  <Route path="posts" element={
                    <Suspense fallback={<div>Yükleniyor...</div>}>
                      {React.createElement(lazy(() => import('../../pages/user/PostsPage').then(m => ({ default: m.PostsPage }))))}
                    </Suspense>
                  } />
                </Routes>
              </ProtectedRoute>
            } />
          </Route>

          {/* Standalone Auth Pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Role-based Panels (Standalone, own layout) */}
          <Route
            path="/editor/*"
            element={
              <ProtectedRoute roles={['editor']}>
                <EditorRoutes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminRoutes />
              </ProtectedRoute>
            }
          />

          {/* Legacy Redirects */}
          <Route path="/user/posts/create" element={<Navigate to="/create" replace />} />
          <Route path="/create-post" element={<Navigate to="/create" replace />} />
          <Route path="/create-community-request" element={<Navigate to="/communities/request" replace />} />
          <Route path="/communities/create" element={<Navigate to="/communities/request" replace />} />
          <Route path="/user/*" element={<Navigate to="/" replace />} />

          {/* Not Found */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
};
