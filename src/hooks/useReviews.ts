import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { ReviewWithProfile } from '../types/database'

export function useVillaReviews(villaId?: string) {
  return useQuery({
    queryKey: ['reviews', villaId ?? 'all'],
    queryFn: async (): Promise<ReviewWithProfile[]> => {
      let query = supabase
        .from('reviews')
        .select('*, customer:profiles(full_name), villa:villas(villa_name)')
        .order('created_at', { ascending: false })
      if (villaId) query = query.eq('villa_id', villaId)
      const { data, error } = await query
      if (error) throw new Error(error.message)
      return (data ?? []) as ReviewWithProfile[]
    },
  })
}

export function useCreateReview() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: {
      villa_id: string
      customer_id: string
      rating: number
      review: string
    }) => {
      const { error } = await supabase.from('reviews').insert(input)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['reviews'] })
    },
  })
}
