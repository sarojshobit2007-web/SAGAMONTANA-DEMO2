import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { Contact } from '../types/database'

export function useCreateContact() {
  return useMutation({
    mutationFn: async (input: {
      name: string
      email: string
      phone?: string
      message: string
    }) => {
      const { error } = await supabase.from('contacts').insert(input)
      if (error) throw new Error(error.message)
    },
  })
}

export function useContacts() {
  return useQuery({
    queryKey: ['contacts'],
    queryFn: async (): Promise<Contact[]> => {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw new Error(error.message)
      return (data ?? []) as Contact[]
    },
  })
}
