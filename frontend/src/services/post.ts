
import type { Post } from '../types'
import api, { extractApiError } from './api'

export interface PostPayload {
  title: string
  content: string
  coverImage?: string
  status?: 'draft' | 'published' | 'pending' | 'rejected'
}

export const postService = {
  async list(): Promise<Post[]> {
    try {
      const { data } = await api.get<Post[]>('/posts')
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async getUserPosts(userId: number): Promise<Post[]> {
    try {
      const { data } = await api.get<Post[]>(`/posts?userId=${userId}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async getBySlug(slug: string): Promise<Post> {
    try {
      const { data } = await api.get<Post>(`/posts/${slug}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async create(payload: PostPayload): Promise<Post> {
    try {
      const { data } = await api.post<Post>('/posts', payload)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async update(slug: string, payload: Partial<PostPayload>): Promise<Post> {
    try {
      const { data } = await api.put<Post>(`/posts/${slug}`, payload)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async remove(slug: string): Promise<{ message: string }> {
    try {
      const { data } = await api.delete<{ message: string }>(`/posts/${slug}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },
  async uploadCoverImage(file: File): Promise<string> {
    try {
      const formData = new FormData()
      formData.append('image', file)
      const { data } = await api.post<{ imageUrl: string }>(
        '/posts/cover-image',
        formData,
        {
          headers: { 'Content-Type': undefined },
        }
      )
      return data.imageUrl
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },
}
