import { useState, useCallback } from 'react'
import { postService } from '../services/post'
import type { Post } from '../types'

const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Getting started with React Hooks',
    content:
      'React Hooks make component state and lifecycle management straightforward. This primer walks through useState, useEffect and creating custom hooks.',
    author: 'Ahmet',
    createdAt: '2025-09-27T10:00:00.000Z',
    likesCount: 12,
    commentsCount: 3,
  },
  {
    id: '2',
    title: 'TypeScript for safer React apps',
    content:
      'TypeScript adds a strong type system on top of JavaScript. Here is how to migrate an existing React project to TypeScript step by step.',
    author: 'Ayse',
    createdAt: '2025-09-26T14:30:00.000Z',
    likesCount: 7,
    commentsCount: 1,
  },
  {
    id: '3',
    title: 'Styling quickly with Tailwind CSS',
    content:
      'Tailwind CSS is a utility-first CSS framework. Instead of writing CSS files you compose utility classes right in your markup to build interfaces faster.',
    author: 'Mehmet',
    createdAt: '2025-09-25T09:15:00.000Z',
    likesCount: 20,
    commentsCount: 5,
  },
]

const sortPosts = (
  list: Post[],
  sortBy: 'latest' | 'popular' | 'trending'
): Post[] => {
  const next = [...list]
  if (sortBy === 'latest') {
    next.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  } else if (sortBy === 'popular') {
    next.sort((a, b) => (b.likesCount || 0) - (a.likesCount || 0))
  } else {
    next.sort(
      (a, b) =>
        (b.likesCount || 0) + (b.commentsCount || 0) -
        ((a.likesCount || 0) + (a.commentsCount || 0))
    )
  }
  return next
}

export const usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([])
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  const fetchPosts = useCallback(
    async (sortBy: 'latest' | 'popular' | 'trending' = 'trending') => {
      setLoading(true)
      try {
        const data = await postService.list()
        setPosts(sortPosts(data, sortBy))
      } catch (error) {
        console.warn('Post API erişilemedi, mock veri kullanıldı.', error)
        setPosts(sortPosts(mockPosts, sortBy))
      } finally {
        setLoading(false)
      }
    },
    []
  )

  const fetchPostById = useCallback(async (id: string) => {
    setLoading(true)
    try {
      const data = await postService.getBySlug(id)
      setPost(data)
    } catch (error) {
      console.warn('Tekil post API erişilemedi, mock veri kullanıldı.', error)
      const fallback = mockPosts.find((p) => p.id === id)
      setPost(fallback || null)
    } finally {
      setLoading(false)
    }
  }, [])

  return { posts, post, loading, fetchPosts, fetchPostById }
}
