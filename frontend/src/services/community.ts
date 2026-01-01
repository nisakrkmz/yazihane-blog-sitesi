import api, { extractApiError } from './api'
import type { Community } from '../types'

export interface CommunityStatus {
  isMember: boolean
  memberRole: 'member' | 'moderator' | 'admin' | null
  membersCount: number
}

export interface CommunityMember {
  id: number
  communityId: number
  userId: number
  role: 'member' | 'moderator' | 'admin'
  createdAt: string
  User: {
    id: number
    username: string
    email: string
  }
}

export const communityService = {
  async list(): Promise<Community[]> {
    try {
      const { data } = await api.get<Community[]>('/communities')
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async getStatus(id: number): Promise<CommunityStatus> {
    try {
      const { data } = await api.get<CommunityStatus>(`/communities/${id}/status`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async getMembers(id: number): Promise<CommunityMember[]> {
    try {
      const { data } = await api.get<CommunityMember[]>(`/communities/${id}/members`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async join(id: number): Promise<{ message: string }> {
    try {
      const { data } = await api.post<{ message: string }>(`/communities/${id}/join`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async leave(id: number): Promise<{ message: string }> {
    try {
      const { data } = await api.post<{ message: string }>(`/communities/${id}/leave`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async request(payload: { name: string; description: string; image?: File | null }): Promise<{ message: string }> {
    try {
      const formData = new FormData()
      formData.append('name', payload.name)
      formData.append('description', payload.description)
      if (payload.image) {
        formData.append('image', payload.image)
      }

      const { data } = await api.post<{ message: string }>('/communities/request', formData, {
        headers: {
          'Content-Type': undefined,
        },
      })
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async adminList(status?: 'pending' | 'approved' | 'rejected'): Promise<Community[]> {
    try {
      const { data } = await api.get<Community[]>('/communities/admin/all', {
        params: { status }
      })
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async approve(id: number): Promise<{ message: string; community: Community }> {
    try {
      const { data } = await api.put<{ message: string; community: Community }>(`/communities/${id}/approve`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async reject(id: number): Promise<{ message: string; community: Community }> {
    try {
      const { data } = await api.put<{ message: string; community: Community }>(`/communities/${id}/reject`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async delete(id: number): Promise<{ message: string }> {
    try {
      const { data } = await api.delete<{ message: string }>(`/communities/${id}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  }
}
