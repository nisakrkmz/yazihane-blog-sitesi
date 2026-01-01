import { useState } from 'react'
import { communityService } from '../services/community'
import type { Community } from '../types'

export const useCommunities = () => {
  const [communities, setCommunities] = useState<Community[]>([])
  const [loading, setLoading] = useState<boolean>(false)

  const fetchPopularCommunities = async () => {
    setLoading(true)
    try {
      const data = await communityService.list()
      const sorted = [...data].sort((a, b) => b.membersCount - a.membersCount)
      setCommunities(sorted)
    } catch (error) {
      console.warn('Community API erişilemedi, mock veri kullanıldı.', error)
      setCommunities(await communityService.list())
    } finally {
      setLoading(false)
    }
  }

  return { communities, loading, fetchPopularCommunities }
}
