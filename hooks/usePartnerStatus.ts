import { useQuery } from '@tanstack/react-query'
import type { Partner } from '@/types'

export function usePartnerStatus(username: string | null) {
  return useQuery<Partner>({
    queryKey: ['partner-status', username],
    queryFn: () =>
      fetch(`/api/partner/${username}`).then((r) => {
        if (!r.ok) throw new Error('Partner not found')
        return r.json()
      }),
    enabled: !!username,
    refetchInterval: (query) => {
      const data = query.state.data
      if (!data) return 3000
      if (data.imageStatus === 'ready' || data.imageStatus === 'failed') return false
      return 3000
    },
  })
}
