import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { announcementService } from '../services/announcement'
import { Card } from '../components/shared/Card'
import { Button } from '../components/shared/Button'
import { resolveImageUrl } from '../utils/resolveAssetUrl'
import type { Announcement } from '../types'

export const AnnouncementDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const [announcement, setAnnouncement] = useState<Announcement | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadAnnouncement = async () => {
      if (!slug) return
      setLoading(true)
      setError('')
      try {
        const data = await announcementService.getPublicBySlug(slug)
        setAnnouncement(data)
      } catch (err: any) {
        setError(err.message || 'Announcement not found')
      } finally {
        setLoading(false)
      }
    }

    loadAnnouncement()
  }, [slug])

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <div className="mb-6">
        <Button variant="outline" onClick={() => navigate(-1)}>
          Back
        </Button>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : error ? (
        <Card className="p-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Announcement not found
          </h1>
          <p className="text-gray-600 dark:text-gray-400">{error}</p>
        </Card>
      ) : announcement ? (
        <Card className="p-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
            {announcement.title}
          </h1>
          {announcement.createdAt && (
            <p className="text-sm text-gray-500 mb-4">
              {new Date(announcement.createdAt).toLocaleDateString('tr-TR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          )}
          {announcement.imageUrl && (
            <img
              src={resolveImageUrl(announcement.imageUrl)}
              alt={announcement.title}
              className="w-full rounded-lg mb-6 max-h-[420px] object-cover"
            />
          )}
          <div className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
            {announcement.content}
          </div>
        </Card>
      ) : null}
    </div>
  )
}
