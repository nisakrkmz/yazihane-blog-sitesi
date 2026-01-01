import { useCallback, useState } from 'react'
import { announcementService, type AnnouncementPayload } from '../services/announcement'
import type { Announcement } from '../types'

export const useAnnouncements = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(false)

  const fetchAnnouncements = useCallback(async (isAdmin = false) => {
    setLoading(true)
    try {
      const data = isAdmin
        ? await announcementService.listAdmin()
        : await announcementService.listPublic()
      setAnnouncements(data)
    } finally {
      setLoading(false)
    }
  }, [])

  const addAnnouncement = useCallback(async (payload: AnnouncementPayload) => {
    setLoading(true)
    try {
      const created = await announcementService.create(payload)
      setAnnouncements((prev) => [created, ...prev])
      return created
    } finally {
      setLoading(false)
    }
  }, [])

  const updateAnnouncement = useCallback(async (id: string | number, payload: AnnouncementPayload) => {
    setLoading(true)
    try {
      const updated = await announcementService.update(id, payload)
      setAnnouncements((prev) => prev.map((item) => String(item.id) === String(id) ? updated : item))
      return updated
    } finally {
      setLoading(false)
    }
  }, [])

  const removeAnnouncement = useCallback(async (id: string | number) => {
    await announcementService.remove(id)
    setAnnouncements((prev) => prev.filter((item) => String(item.id) !== String(id)))
  }, [])

  return { announcements, loading, fetchAnnouncements, addAnnouncement, updateAnnouncement, removeAnnouncement }
}
