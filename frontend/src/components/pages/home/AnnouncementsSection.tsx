import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Announcement } from '../../../types'
import { Card } from '../../shared/Card'
import { Button } from '../../shared/Button'
import { Megaphone, CalendarDays, ArrowRight, X } from 'lucide-react'
import { resolveImageUrl } from '../../../utils/resolveAssetUrl'

type Props = {
  announcements: Announcement[]
  loading: boolean
}

export const AnnouncementsSection: React.FC<Props> = ({ announcements, loading }) => {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null)

  // Backend zaten sadece published olanları gönderiyor, ama yine de filtreleme yapalım
  const publishedAnnouncements = announcements.filter(
    (announcement) => announcement.status === 'published' || announcement.isPublished === true
  )

  return (
    <>
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="flex items-center justify-between mb-6">
        <div>
            <p className="text-xs uppercase tracking-[0.3em] text-orange-500 font-semibold mb-1">
              GÜNCELLEME
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-orange-600" />
            Haber & Duyurular
          </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Yöneticiler tarafından paylaşılan son gelişmeler ve önemli bilgiler
          </p>
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
              <Card
                key={idx}
                className="p-4 h-40 bg-white dark:bg-gray-800 border-orange-100 dark:border-gray-700 animate-pulse"
              />
          ))}
        </div>
        ) : publishedAnnouncements.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {publishedAnnouncements.map((item) => (
            <Card
              key={item.id}
                onClick={() => setSelectedAnnouncement(item)}
                className="p-5 bg-white dark:bg-gray-800 shadow-md border border-orange-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer group"
            >
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-2">
                  <span className="inline-flex items-center gap-1 font-semibold text-orange-600 dark:text-orange-400">
                    <Megaphone className="w-4 h-4" />
                    Duyuru
                </span>
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="w-4 h-4" />
                    {new Date(item.createdAt).toLocaleDateString('tr-TR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                </span>
              </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                {item.title}
              </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3 mb-3">
                  {item.content}
                </p>
              {item.imageUrl && (
                  <div className="h-28 overflow-hidden rounded-lg mb-3">
                  <img
                    src={resolveImageUrl(item.imageUrl)}
                    alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    loading="lazy"
                  />
                </div>
              )}
                <div className="flex items-center text-orange-600 dark:text-orange-400 text-sm font-medium group-hover:gap-2 transition-all">
                  <span>Devamını Oku</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
            </Card>
          ))}
        </div>
      ) : (
          <Card className="p-8 text-center bg-white dark:bg-gray-800 border border-orange-100 dark:border-gray-700">
          <div className="flex flex-col items-center justify-center space-y-3">
              <Megaphone className="w-10 h-10 text-gray-300 dark:text-gray-600" />
              <p className="text-gray-600 dark:text-gray-400">
                Henüz duyuru paylaşılmadı.
              </p>
          </div>
        </Card>
      )}
    </section>

      {/* Duyuru Detay Modal */}
      {selectedAnnouncement && (
        <div
          className="fixed inset-0 bg-black/50 dark:bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedAnnouncement(null)}
        >
          <Card
            className="max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Megaphone className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                    Duyuru
                  </span>
                </div>
                <button
                  onClick={() => setSelectedAnnouncement(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                </button>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                <CalendarDays className="w-4 h-4" />
                <span>
                  {new Date(selectedAnnouncement.createdAt).toLocaleDateString('tr-TR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {selectedAnnouncement.title}
              </h2>

              {selectedAnnouncement.imageUrl && (
                <div className="mb-4 rounded-lg overflow-hidden">
                  <img
                    src={resolveImageUrl(selectedAnnouncement.imageUrl)}
                    alt={selectedAnnouncement.title}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                {selectedAnnouncement.content}
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  )
}
