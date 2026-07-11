import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { BlockedDate } from '../types/database'

export function useBlockedDates(villaId?: string) {
  return useQuery({
    queryKey: ['blocked-dates', villaId ?? 'all'],
    queryFn: async (): Promise<BlockedDate[]> => {
      let query = supabase
        .from('blocked_dates')
        .select('*')
        .order('start_date', { ascending: true })
      if (villaId) query = query.eq('villa_id', villaId)
      const { data, error } = await query
      if (error) throw new Error(error.message)
      return (data ?? []) as BlockedDate[]
    },
  })
}

export function useCreateBlockedDate() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: {
      villa_id: string
      start_date: string
      end_date: string
      reason?: string
    }) => {
      const { error } = await supabase.from('blocked_dates').insert(input)
      if (error) throw new Error(error.message)
    },
    onSuccess: (_d, vars) => {
      qc.invalidateQueries({ queryKey: ['blocked-dates'] })
      qc.invalidateQueries({ queryKey: ['availability', vars.villa_id] })
    },
  })
}

export function useDeleteBlockedDate() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('blocked_dates').delete().eq('id', id)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['blocked-dates'] })
      qc.invalidateQueries({ queryKey: ['availability'] })
    },
  })
}
