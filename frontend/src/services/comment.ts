import api, { extractApiError } from './api'

export interface Comment {
  id: number
  text: string
  postId: number
  userId: number
  createdAt: string
  updatedAt: string
  User?: {
    id: number
    username: string
  }
}

export interface CommentPayload {
  text: string
  postId: number
}

export const commentService = {
  async getByPost(postId: number): Promise<Comment[]> {
    try {
      const { data } = await api.get<Comment[]>(`/comments/post/${postId}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async create(payload: CommentPayload): Promise<Comment> {
    try {
      const { data } = await api.post<Comment>('/comments', payload)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async update(id: number, text: string): Promise<Comment> {
    try {
      const { data } = await api.put<Comment>(`/comments/${id}`, { text })
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async remove(id: number): Promise<{ message: string }> {
    try {
      const { data } = await api.delete<{ message: string }>(`/comments/${id}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },
}

