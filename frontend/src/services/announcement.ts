import type { Announcement } from '../types'
import api, { extractApiError } from './api'

export type AnnouncementPayload = {
  title: string
  content: string
  imageUrl?: string
  file?: File
  isPublished?: boolean
  pinned?: boolean
}

export const announcementService = {
  // Public Endpoint (Pinned + Published)
  async listPublic(): Promise<Announcement[]> {
    try {
      const { data } = await api.get<Announcement[]>('/announcements/public')

      return data
    } catch (error) {
      // console.error('[announcementService] listPublic error:', error)
      return []
    }
  },

  async getPublicBySlug(slug: string): Promise<Announcement> {
    try {
      const { data } = await api.get<Announcement>(`/announcements/public/${slug}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  // Admin Endpoint (All)
  async listAdmin(): Promise<Announcement[]> {
    try {
      const { data } = await api.get<Announcement[]>('/announcements')
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async getById(id: string | number): Promise<Announcement> {
    try {
      const { data } = await api.get<Announcement>(`/announcements/${id}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async create(payload: AnnouncementPayload): Promise<Announcement> {
    try {
      const formData = new FormData()
      formData.append('title', payload.title)
      formData.append('content', payload.content)

      // File upload - backend'de "image" field'ı bekleniyor
      if (payload.file) {
        formData.append('image', payload.file)
      }

      // Status: isPublished true ise 'published', false ise 'draft'
      const status = payload.isPublished ? 'published' : 'draft'
      formData.append('status', status)

      // Pinned: boolean'ı string'e çevir
      if (payload.pinned !== undefined) {
        formData.append('pinned', String(payload.pinned))
      }



      const { data } = await api.post<Announcement>('/announcements', formData, {
        headers: { 'Content-Type': undefined },
      })


      return data
    } catch (error: any) {
      // console.error('[announcementService] Error creating announcement:', error)
      // console.error('[announcementService] Error response:', error.response?.data)
      throw new Error(extractApiError(error))
    }
  },

  async update(id: string | number, payload: Partial<AnnouncementPayload>): Promise<Announcement> {
    try {
      const formData = new FormData()
      if (payload.title) formData.append('title', payload.title)
      if (payload.content) formData.append('content', payload.content)

      if (payload.file) {
        formData.append('image', payload.file)
      }

      if (payload.isPublished !== undefined) {
        const status = payload.isPublished ? 'published' : 'draft'
        formData.append('status', status)
      }

      if (payload.pinned !== undefined) {
        formData.append('pinned', String(payload.pinned))
      }

      const { data } = await api.put<Announcement>(`/announcements/${id}`, formData, {
        headers: { 'Content-Type': undefined },
      })

      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async remove(id: string | number): Promise<{ message: string }> {
    try {
      const { data } = await api.delete<{ message: string }>(`/announcements/${id}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },
}
