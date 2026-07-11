import { useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { Villa } from '../types/database'

export type VillaInput = Partial<Villa>

export function useCreateVilla() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: VillaInput) => {
      const { data, error } = await supabase
        .from('villas')
        .insert(input)
        .select('*')
        .single()
      if (error) throw new Error(error.message)
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['villas'] }),
  })
}

export function useUpdateVilla() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...input }: VillaInput & { id: string }) => {
      const { error } = await supabase.from('villas').update(input).eq('id', id)
      if (error) throw new Error(error.message)
    },
    onSuccess: (_d, vars) => {
      qc.invalidateQueries({ queryKey: ['villas'] })
      qc.invalidateQueries({ queryKey: ['villa', vars.id] })
    },
  })
}

export function useDeleteVilla() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('villas').delete().eq('id', id)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['villas'] }),
  })
}
