import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { BookingWithRelations, BookingStatus, PaymentStatus } from '../types/database'

export interface CreateBookingInput {
  villa_id: string
  customer_id: string
  check_in: string
  check_out: string
  guests: number
  total_amount: number
  special_request?: string
}

/** Customer's own bookings */
export function useMyBookings(customerId: string | undefined) {
  return useQuery({
    queryKey: ['my-bookings', customerId],
    enabled: !!customerId,
    queryFn: async (): Promise<BookingWithRelations[]> => {
      const { data, error } = await supabase
        .from('bookings')
        .select('*, villa:villas(*)')
        .eq('customer_id', customerId!)
        .order('created_at', { ascending: false })
      if (error) throw new Error(error.message)
      return (data ?? []) as BookingWithRelations[]
    },
  })
}

/** Admin: all bookings with villa + customer */
export function useAllBookings() {
  return useQuery({
    queryKey: ['all-bookings'],
    queryFn: async (): Promise<BookingWithRelations[]> => {
      const { data, error } = await supabase
        .from('bookings')
        .select('*, villa:villas(*), customer:profiles(*)')
        .order('created_at', { ascending: false })
      if (error) throw new Error(error.message)
      return (data ?? []) as BookingWithRelations[]
    },
  })
}

export function useCreateBooking() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: CreateBookingInput) => {
      const { data, error } = await supabase
        .from('bookings')
        .insert(input)
        .select('*')
        .single()
      if (error) throw new Error(error.message)
      return data
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ['my-bookings'] })
      qc.invalidateQueries({ queryKey: ['availability', vars.villa_id] })
      qc.invalidateQueries({ queryKey: ['all-bookings'] })
    },
  })
}

export function useUpdateBookingStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: {
      id: string
      booking_status?: BookingStatus
      payment_status?: PaymentStatus
    }) => {
      const { id, ...rest } = input
      const { error } = await supabase.from('bookings').update(rest).eq('id', id)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['all-bookings'] })
      qc.invalidateQueries({ queryKey: ['my-bookings'] })
      qc.invalidateQueries({ queryKey: ['availability'] })
    },
  })
}

export function useCancelBooking() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('bookings')
        .update({ booking_status: 'cancelled' })
        .eq('id', id)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['my-bookings'] })
      qc.invalidateQueries({ queryKey: ['all-bookings'] })
      qc.invalidateQueries({ queryKey: ['availability'] })
    },
  })
}
