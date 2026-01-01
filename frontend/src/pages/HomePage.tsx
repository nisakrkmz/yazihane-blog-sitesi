
import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HeroSection } from '../components/pages/home/HeroSection';
import { StatsSection } from '../components/pages/home/StatsSection';
import { MainContent } from '../components/pages/home/MainContent';
import { GallerySection } from '../components/pages/home/GallerySection';
import { AnnouncementsSection } from '../components/pages/home/AnnouncementsSection';

import { usePosts } from '../hooks/usePosts';
import { useCommunities } from '../hooks/useCommunities';
import { useGallery } from '../hooks/useGallery';
import { useAnnouncements } from '../hooks/useAnnouncements';
import { useAuth } from '../hooks/useAuth';
import { useMetrics } from '../hooks/useMetrics';
import type { Post } from '../types';

export const HomePage: React.FC = () => {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const { posts, loading: postsLoading, fetchPosts } = usePosts();
  const { fetchPopularCommunities } = useCommunities();
  const { images, albums, loading: galleryLoading, fetchImages, fetchAlbums, addImage } = useGallery();
  const { announcements, loading: announcementsLoading, fetchAnnouncements } = useAnnouncements();
  const { metrics, realtimeMetrics, loading: metricsLoading, error: metricsError, fetchMetrics, registerVisit } = useMetrics();
  const hasRegisteredVisit = useRef(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'trending'>('trending');
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const canManageGallery = !!user && user.role === 'admin';

  useEffect(() => {
    fetchPosts(sortBy);
    fetchPopularCommunities();
    fetchImages();
    fetchAlbums(); // Fetch public albums
    fetchAnnouncements(false); // Public announcements by default
  }, [sortBy, fetchImages, fetchAnnouncements, fetchPosts, fetchAlbums]);

  useEffect(() => {
    if (!hasRegisteredVisit.current) {
      hasRegisteredVisit.current = true;
      registerVisit().finally(() => {
        fetchMetrics();
      });
      return;
    }
    fetchMetrics();
  }, [fetchMetrics, registerVisit]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetchMetrics();
    }, 10000);
    return () => clearInterval(interval);
  }, [fetchMetrics]);

  useEffect(() => {
    if (searchQuery) {
      const filtered = posts.filter(
        post =>
          post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredPosts(filtered);
    } else {
      setFilteredPosts(posts);
    }
  }, [posts, searchQuery]);

  useEffect(() => {
    const q = params.get('q') || '';
    setSearchQuery(q);
  }, [params]);

  useEffect(() => {
    const current = params.get('q') || '';
    if (searchQuery !== current) {
      const next = new URLSearchParams(params);
      if (searchQuery) next.set('q', searchQuery);
      else next.delete('q');
      setParams(next, { replace: true });
    }
  }, [searchQuery, params, setParams]);

  const handleSortChange = (newSortBy: typeof sortBy) => {
    setSortBy(newSortBy);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <HeroSection
        metrics={metrics}
        realtimeMetrics={realtimeMetrics}
        loading={metricsLoading}
      />

      <div id="announcements">
        <AnnouncementsSection announcements={announcements} loading={announcementsLoading} />
      </div>

      <div id="gallery">
        <GallerySection
          images={images.slice(0, 6)}
          albums={albums}
          loading={galleryLoading}
          canManage={canManageGallery}
          showViewAllLink={true}
          onAddImage={async (payload) => {
            await addImage({ ...payload, description: '', postId: null })
          }}
        />
      </div>

      {/* Stats only for logged in regular users */}
      {user && user.role === 'user' && <StatsSection />}

      <div id="posts-section">
        <MainContent
          posts={filteredPosts}
          loading={postsLoading}
          sortBy={sortBy}
          handleSortChange={handleSortChange}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      </div>
    </div>
  );
};
