import { useState, useEffect, useCallback } from 'react'
import { commentService, type Comment } from '../services/comment'
import toast from 'react-hot-toast'

export function useComments(postId: number | null) {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchComments = useCallback(async () => {
    if (!postId) return
    
    setLoading(true)
    setError(null)
    try {
      const data = await commentService.getByPost(postId)
      setComments(data)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Yorumlar yüklenemedi'
      setError(message)
      console.error('Error fetching comments:', err)
    } finally {
      setLoading(false)
    }
  }, [postId])

  useEffect(() => {
    fetchComments()
  }, [fetchComments])

  const addComment = async (text: string) => {
    if (!postId) return
    
    try {
      const newComment = await commentService.create({ text, postId })
      setComments((prev) => [...prev, newComment])
      toast.success('Yorum eklendi')
      return newComment
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Yorum eklenemedi'
      toast.error(message)
      throw err
    }
  }

  const updateComment = async (id: number, text: string) => {
    try {
      const updated = await commentService.update(id, text)
      setComments((prev) =>
        prev.map((comment) => (comment.id === id ? updated : comment))
      )
      toast.success('Yorum güncellendi')
      return updated
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Yorum güncellenemedi'
      toast.error(message)
      throw err
    }
  }

  const deleteComment = async (id: number) => {
    try {
      await commentService.remove(id)
      setComments((prev) => prev.filter((comment) => comment.id !== id))
      toast.success('Yorum silindi')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Yorum silinemedi'
      toast.error(message)
      throw err
    }
  }

  return {
    comments,
    loading,
    error,
    addComment,
    updateComment,
    deleteComment,
    refetch: fetchComments,
  }
}

