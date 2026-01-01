import api, { extractApiError } from './api'

export interface LikeStatus {
  isLiked: boolean
  likeCount: number
}

export const likeService = {
  async togglePostLike(postId: number): Promise<{ liked: boolean; likeCount: number }> {
    try {
      const { data } = await api.post<{ liked: boolean; likeCount: number }>(`/likes/posts/${postId}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async getPostLikeStatus(postId: number): Promise<LikeStatus> {
    try {
      const { data } = await api.get<LikeStatus>(`/likes/posts/${postId}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async toggleCommentLike(commentId: number): Promise<{ liked: boolean; likeCount: number }> {
    try {
      const { data } = await api.post<{ liked: boolean; likeCount: number }>(`/likes/comments/${commentId}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async getCommentLikeStatus(commentId: number): Promise<LikeStatus> {
    try {
      const { data } = await api.get<LikeStatus>(`/likes/comments/${commentId}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },
}

