
import type { User } from '../types'
import api, { extractApiError } from './api'

export interface AuthResponse {
  message?: string
  token?: string
  user: User
}

export interface LoginPayload {
  email: string
  password: string
  rememberMe?: boolean
}

export interface RegisterPayload extends LoginPayload {
  username: string
  newsletter?: boolean
}

export const authService = {
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    try {
      const { data } = await api.post<AuthResponse>('/users/register', payload)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async login(payload: LoginPayload): Promise<AuthResponse> {
    try {
      const { data } = await api.post<AuthResponse>('/users/login', payload)
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async logout() {
    try {
      await api.post('/users/logout')
    } catch (error) {
    }
  },

  async ping() {
    try {
      await api.post('/users/ping')
    } catch (error) {
    }
  },

  async me(): Promise<User> {
    try {
      const { data } = await api.get<User>('/users/me')
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },
}
