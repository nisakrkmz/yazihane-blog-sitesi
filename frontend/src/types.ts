// Shared application types

export type Post = {
  id: number
  title: string
  slug: string
  content: string
  coverImage?: string
  status: 'draft' | 'pending' | 'published' | 'rejected' | 'archived'
  userId: number
  User?: {
    id: number
    username: string
  }
  viewsCount?: number
  publishedAt?: string | null
  createdAt: string
  updatedAt?: string
  likesCount: number
  commentsCount: number
}

export type Community = {
  id: string
  name: string
  slug: string
  description?: string
  imageUrl?: string
  membersCount: number
  status?: 'pending' | 'approved' | 'rejected'
  creator?: {
    id: number
    username: string
  }
}

export type User = {
  id: string
  name: string
  username: string
  email: string
  role?: 'user' | 'editor' | 'admin'
}

export type GalleryImage = {
  id: string | number
  title: string
  imageUrl: string
  description?: string
  tags: string[]
  postId?: number | null
  userId?: number | null
  createdAt: string
}

export type Announcement = {
  id: string | number
  title: string
  slug?: string
  content: string
  imageUrl?: string | null
  isPublished?: boolean
  pinned?: boolean
  status?: 'draft' | 'pending_review' | 'published' | 'rejected'
  createdAt: string
  userId?: number | null
}

export type MetricsResponse = {
  totalUsers: number
  totalVisits: number
  totalVisitors: number
  onlineUsers: number
  activeVisitors: number
  you: {
    isLoggedIn: boolean
    userId: string | null
    visitorId: string | null
  }
}
