import api, { extractApiError } from './api'

export interface DashboardStats {
  stats: {
    totalUsers: number
    totalPosts: number
    totalComments: number
    totalAnnouncements: number
    totalCommunities: number
    totalGalleryImages: number
    totalLikes: number
    pendingAnnouncements: number
    usersByRole: {
      admin: number
      editor: number
      user: number
    }
  }
  recentPosts: any[]
  recentUsers: any[]
}

export interface User {
  id: number
  username: string
  email: string
  role: 'user' | 'editor' | 'admin'
  createdAt: string
}

export interface UsersResponse {
  users: User[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface UserPost {
  id: number
  title: string
  slug: string
  status: string
  createdAt: string
  viewsCount: number
}

export interface UserCommunity {
  id: number
  name: string
  slug: string
  description?: string
  imageUrl?: string
  CommunityMember?: {
    role: string
  }
}

export interface UserDetails {
  user: {
    id: number
    username: string
    email: string
    role: 'user' | 'editor' | 'admin'
    createdAt: string
    updatedAt: string
    Posts?: UserPost[]
    Communities?: UserCommunity[]
  }
  stats: {
    postsCount: number
    commentsCount: number
    communitiesCount: number
  }
}

export const adminService = {
  async getDashboardStats(): Promise<DashboardStats> {
    try {
      const { data } = await api.get<DashboardStats>('/admin/dashboard')
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async getUsers(params?: {
    page?: number
    limit?: number
    role?: string
    search?: string
  }): Promise<UsersResponse> {
    try {
      const { data } = await api.get<UsersResponse>('/admin/users', { params })
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async getUserDetails(id: number): Promise<UserDetails> {
    try {
      const { data } = await api.get<UserDetails>(`/admin/users/${id}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async updateUserRole(id: number, role: 'user' | 'editor' | 'admin'): Promise<any> {
    try {
      const { data } = await api.put(`/admin/users/${id}/role`, { role })
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async deleteUser(id: number): Promise<{ message: string }> {
    try {
      const { data } = await api.delete<{ message: string }>(`/admin/users/${id}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },
}

