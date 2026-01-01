
import type { User } from '../types'
import api, { extractApiError } from './api'

export interface UpdateUserPayload {
  username?: string
  email?: string
  password?: string
}

export const userService = {
  async list(): Promise<User[]> {
    try {
      const { data } = await api.get<User[]>('/users')
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async getById(id: string): Promise<User> {
    try {
      const { data } = await api.get<User>(`/users/${id}`)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async update(id: string, payload: UpdateUserPayload): Promise<User> {
    try {
      const { data } = await api.put<User>(`/users/${id}`, payload)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },
}
