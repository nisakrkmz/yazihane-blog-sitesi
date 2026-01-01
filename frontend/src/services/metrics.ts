import api, { extractApiError } from './api'
import type { MetricsResponse } from '../types'

export const metricsService = {
  async get(): Promise<MetricsResponse> {
    try {
      const { data } = await api.get<MetricsResponse>('/metrics')
      return data
    } catch (error) {
      throw new Error(extractApiError(error))
    }
  },

  async getRealtimeMetrics(): Promise<{ activeVisitors: number; onlineUsers: number }> {
    try {
      const { data } = await api.get('/metrics/realtime')
      return data
    } catch (error) {
      return { activeVisitors: 0, onlineUsers: 0 }
    }
  },

  async registerVisit(siteKey?: string): Promise<{ siteKey: string; totalVisits: number; counted: boolean } | null> {
    try {
      const { data } = await api.post('/metrics/visit', siteKey ? { siteKey } : {})
      return data
    } catch (error) {
      return null
    }
  }
}
