import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { eachDateInRange, parseDateOnly, toDateOnly } from '../lib/utils'

export interface AvailabilityData {
  /** Set of unavailable date strings (yyyy-mm-dd) that cannot be checked-in on */
  unavailable: Set<string>
}

/**
 * Fetches confirmed/pending bookings + admin blocked dates for a villa
 * and returns the set of unavailable nights.
 */
export function useAvailability(villaId: string | undefined) {
  return useQuery({
    queryKey: ['availability', villaId],
    enabled: !!villaId,
    queryFn: async (): Promise<AvailabilityData> => {
      const unavailable = new Set<string>()

      const [bookingsRes, blockedRes] = await Promise.all([
        supabase
          .from('bookings')
          .select('check_in, check_out, booking_status')
          .eq('villa_id', villaId!)
          .in('booking_status', ['pending', 'confirmed']),
        supabase
          .from('blocked_dates')
          .select('start_date, end_date')
          .eq('villa_id', villaId!),
      ])

      if (bookingsRes.error) throw new Error(bookingsRes.error.message)
      if (blockedRes.error) throw new Error(blockedRes.error.message)

      for (const b of bookingsRes.data ?? []) {
        const dates = eachDateInRange(parseDateOnly(b.check_in), parseDateOnly(b.check_out))
        dates.forEach((d) => unavailable.add(toDateOnly(d)))
      }

      for (const bd of blockedRes.data ?? []) {
        // Blocked dates are inclusive of end_date
        const end = parseDateOnly(bd.end_date)
        end.setDate(end.getDate() + 1)
        const dates = eachDateInRange(parseDateOnly(bd.start_date), end)
        dates.forEach((d) => unavailable.add(toDateOnly(d)))
      }

      return { unavailable }
    },
  })
}
