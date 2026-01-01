import { useState, useEffect, useCallback } from 'react'
import { likeService, type LikeStatus } from '../services/like'
import { useAuth } from './useAuth'

export function usePostLike(postId: number | null) {
  const { user } = useAuth()
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [loading, setLoading] = useState(false)

  const fetchStatus = useCallback(async () => {
    if (!postId) return
    
    try {
      const status = await likeService.getPostLikeStatus(postId)
      setIsLiked(status.isLiked)
      setLikeCount(status.likeCount)
    } catch (err) {
      console.error('Error fetching like status:', err)
    }
  }, [postId])

  useEffect(() => {
    fetchStatus()
  }, [fetchStatus])

  const toggleLike = async () => {
    if (!user || !postId) return
    
    setLoading(true)
    try {
      const result = await likeService.togglePostLike(postId)
      setIsLiked(result.liked)
      setLikeCount(result.likeCount)
    } catch (err) {
      console.error('Error toggling like:', err)
    } finally {
      setLoading(false)
    }
  }

  return {
    isLiked,
    likeCount,
    loading,
    toggleLike,
    refetch: fetchStatus,
  }
}

export function useCommentLike(commentId: number | null) {
  const { user } = useAuth()
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [loading, setLoading] = useState(false)

  const fetchStatus = useCallback(async () => {
    if (!commentId) return
    
    try {
      const status = await likeService.getCommentLikeStatus(commentId)
      setIsLiked(status.isLiked)
      setLikeCount(status.likeCount)
    } catch (err) {
      console.error('Error fetching like status:', err)
    }
  }, [commentId])

  useEffect(() => {
    fetchStatus()
  }, [fetchStatus])

  const toggleLike = async () => {
    if (!user || !commentId) return
    
    setLoading(true)
    try {
      const result = await likeService.toggleCommentLike(commentId)
      setIsLiked(result.liked)
      setLikeCount(result.likeCount)
    } catch (err) {
      console.error('Error toggling like:', err)
    } finally {
      setLoading(false)
    }
  }

  return {
    isLiked,
    likeCount,
    loading,
    toggleLike,
    refetch: fetchStatus,
  }
}

