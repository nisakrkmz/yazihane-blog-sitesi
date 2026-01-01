import { useCallback, useState } from 'react'
import { metricsService } from '../services/metrics'
import type { MetricsResponse } from '../types'

export const useMetrics = () => {
  const [metrics, setMetrics] = useState<MetricsResponse | null>(null)
  const [realtimeMetrics, setRealtimeMetrics] = useState<{ activeVisitors: number; onlineUsers: number } | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchMetrics = useCallback(async () => {
    // keeping loading true only for initial load or manual refresh if needed
    // for polling, we might want to avoid flickering loading state
    try {
      const [data, realtime] = await Promise.all([
        metricsService.get(),
        metricsService.getRealtimeMetrics()
      ])
      setMetrics(data)
      setRealtimeMetrics(realtime)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Beklenmeyen bir hata olustu')
    }
  }, [])

  const registerVisit = useCallback(async (siteKey?: string) => {
    await metricsService.registerVisit(siteKey)
  }, [])

  return { metrics, realtimeMetrics, loading, error, fetchMetrics, registerVisit }
}
