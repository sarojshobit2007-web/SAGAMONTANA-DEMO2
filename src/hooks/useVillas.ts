import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { Villa } from '../types/database'

export function useVillas(includeInactive = false) {
  return useQuery({
    queryKey: ['villas', { includeInactive }],
    queryFn: async (): Promise<Villa[]> => {
      let query = supabase.from('villas').select('*').order('created_at', { ascending: true })
      if (!includeInactive) query = query.eq('status', 'active')
      const { data, error } = await query
      if (error) throw new Error(error.message)
      return (data ?? []) as Villa[]
    },
  })
}

export function useVilla(id: string | undefined) {
  return useQuery({
    queryKey: ['villa', id],
    enabled: !!id,
    queryFn: async (): Promise<Villa | null> => {
      const { data, error } = await supabase
        .from('villas')
        .select('*')
        .eq('id', id!)
        .maybeSingle()
      if (error) throw new Error(error.message)
      return (data as Villa) ?? null
    },
  })
}
