import type { GalleryImage } from '../types'
import api, { extractApiError } from './api'

export type Album = {
  id: number
  title: string
  slug: string
  description?: string
  coverImageUrl?: string
  isPublic: boolean
  createdAt: string
  GalleryImages?: GalleryImage[]
}

export type AlbumPayload = {
  title: string
  description?: string
  isPublic?: boolean
}

export type GalleryPayload = {
  title: string
  description?: string
  tags?: string[]
  postId?: number | null
  albumId?: number | null
  file: File
}

export const galleryService = {
  // Public Albums
  async listPublicAlbums(): Promise<Album[]> {
    try {
      const { data } = await api.get<Album[]>('/gallery/albums/public')
      return data
    } catch (error) {
      console.warn('Public album listesi alinmadi', error)
      return []
    }
  },

  // Get Single Album
  async getAlbum(slug: string): Promise<Album> {
    const { data } = await api.get<Album>(`/gallery/albums/${slug}`)
    return data
  },

  // Admin: List All Albums
  async listAllAlbums(): Promise<Album[]> {
    const { data } = await api.get<Album[]>('/gallery/albums')
    return data
  },

  // Admin: Create Album
  async createAlbum(payload: AlbumPayload): Promise<Album> {
    const { data } = await api.post<Album>('/gallery/albums', payload)
    return data
  },

  async list(): Promise<GalleryImage[]> {
    try {
      const { data } = await api.get<GalleryImage[]>('/gallery')
      return data
    } catch (error) {
      return []
    }
  },

  async create(payload: GalleryPayload): Promise<GalleryImage> {
    try {
      const formData = new FormData()
      formData.append('title', payload.title)
      if (payload.description) formData.append('description', payload.description)
      if (payload.tags && payload.tags.length) formData.append('tags', payload.tags.join(','))
      if (payload.postId) formData.append('postId', String(payload.postId))
      if (payload.albumId) formData.append('albumId', String(payload.albumId))
      formData.append('image', payload.file)

      const { data } = await api.post<GalleryImage>('/gallery', formData, {
        headers: { 'Content-Type': undefined },
      })
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async remove(id: string | number): Promise<{ message: string }> {
    try {
      const { data } = await api.delete<{ message: string }>(`/gallery/${id}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },
}
