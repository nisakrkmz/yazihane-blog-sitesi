import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Announcement, Community, Post } from '../types'
import type { Album } from '../services/gallery'
import { announcementService } from '../services/announcement'
import { communityService } from '../services/community'
import { galleryService } from '../services/gallery'
import { postService } from '../services/post'

type SitemapState = {
  posts: Post[]
  announcements: Announcement[]
  albums: Album[]
  communities: Community[]
}

export const SiteMapPage: React.FC = () => {
  const [data, setData] = useState<SitemapState>({
    posts: [],
    announcements: [],
    albums: [],
    communities: [],
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const [posts, announcements, albums, communities] = await Promise.all([
          postService.list(),
          announcementService.listPublic(),
          galleryService.listPublicAlbums(),
          communityService.list(),
        ])
        setData({ posts, announcements, albums, communities })
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Bir hata olustu')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="bg-orange-600 text-white py-10 mb-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Site Haritasi</h1>
          <p className="text-orange-100 text-base md:text-lg">
            Tum sayfalarin ve iceriklerin hizli listesi
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {loading ? (
          <p className="text-gray-600">Yukleniyor...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <div className="grid gap-8 lg:grid-cols-2">
            <section className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Genel Sayfalar</h2>
              <ul className="space-y-2 text-gray-700">
                <li><Link to="/" className="hover:text-orange-600">Ana Sayfa</Link></li>
                <li><Link to="/communities" className="hover:text-orange-600">Topluluklar</Link></li>
                <li><Link to="/gallery" className="hover:text-orange-600">Galeri</Link></li>
                <li><Link to="/about" className="hover:text-orange-600">Hakkimizda</Link></li>
                <li><Link to="/contact" className="hover:text-orange-600">Iletisim</Link></li>
                <li><Link to="/terms" className="hover:text-orange-600">Kullanim Sartlari</Link></li>
                <li><Link to="/privacy" className="hover:text-orange-600">Gizlilik Politikasi</Link></li>
                <li><a href="/sitemap.xml" className="hover:text-orange-600">Sitemap (XML)</a></li>
              </ul>
            </section>

            <section className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Blog Yazilari</h2>
              {data.posts.length === 0 ? (
                <p className="text-gray-500 text-sm">Henuz yazi yok.</p>
              ) : (
                <ul className="space-y-2 text-gray-700">
                  {data.posts.map((post) => (
                    <li key={post.slug}>
                      <Link to={`/posts/${post.slug}`} className="hover:text-orange-600">
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Duyurular</h2>
              {data.announcements.length === 0 ? (
                <p className="text-gray-500 text-sm">Henuz duyuru yok.</p>
              ) : (
                <ul className="space-y-2 text-gray-700">
                  {data.announcements.map((announcement) => (
                    <li key={announcement.id}>
                      <Link to="/#announcements" className="hover:text-orange-600">
                        {announcement.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Galeri</h2>
              {data.albums.length === 0 ? (
                <p className="text-gray-500 text-sm">Henuz album yok.</p>
              ) : (
                <ul className="space-y-2 text-gray-700">
                  {data.albums.map((album) => (
                    <li key={album.slug}>
                      <Link to="/gallery" className="hover:text-orange-600">
                        {album.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6 lg:col-span-2">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Topluluklar</h2>
              {data.communities.length === 0 ? (
                <p className="text-gray-500 text-sm">Henuz topluluk yok.</p>
              ) : (
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-gray-700">
                  {data.communities.map((community) => (
                    <li key={community.id}>
                      <Link to="/communities" className="hover:text-orange-600">
                        {community.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  )
}
