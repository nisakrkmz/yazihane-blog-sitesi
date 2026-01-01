import { useState, useEffect, useCallback } from 'react'
import { communityService, type CommunityStatus } from '../services/community'
import { useAuth } from './useAuth'
import toast from 'react-hot-toast'

export function useCommunityMembership(communityId: number | null) {
  const { user } = useAuth()
  const [status, setStatus] = useState<CommunityStatus | null>(null)
  const [loading, setLoading] = useState(false)

  const fetchStatus = useCallback(async () => {
    if (!communityId) return

    try {
      const data = await communityService.getStatus(communityId)
      setStatus(data)
    } catch (error) {
      console.error('Error fetching community status:', error)
    }
  }, [communityId])

  useEffect(() => {
    fetchStatus()
  }, [fetchStatus])

  const join = async () => {
    if (!communityId || !user) return

    setLoading(true)
    try {
      await communityService.join(communityId)
      toast.success('Topluluğa katıldınız')
      await fetchStatus()
    } catch (error: any) {
      const message = error?.response?.data?.error || error?.message || 'Topluluğa katılamadınız'
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  const leave = async () => {
    if (!communityId || !user) return

    setLoading(true)
    try {
      await communityService.leave(communityId)
      toast.success('Topluluktan ayrıldınız')
      await fetchStatus()
    } catch (error: any) {
      const message = error?.response?.data?.error || error?.message || 'Topluluktan ayrılamadınız'
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return {
    isMember: status?.isMember || false,
    memberRole: status?.memberRole || null,
    membersCount: status?.membersCount || 0,
    loading,
    join,
    leave,
    refetch: fetchStatus,
  }
}

