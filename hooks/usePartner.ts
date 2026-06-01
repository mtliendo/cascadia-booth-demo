import { useQuery } from '@tanstack/react-query'
import type { Partner } from '@/types'

export function usePartner(username: string | null) {
  return useQuery<Partner>({
    queryKey: ['partner', username],
    queryFn: () =>
      fetch(`/api/partner/${username}`).then((r) => {
        if (!r.ok) throw new Error('Partner not found')
        return r.json()
      }),
    enabled: !!username,
  })
}
