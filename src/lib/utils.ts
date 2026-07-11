import type { Villa } from '../types/database'

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function toDateOnly(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function parseDateOnly(value: string): Date {
  const [y, m, d] = value.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

export function nightsBetween(checkIn: Date, checkOut: Date): number {
  const ms = checkOut.getTime() - checkIn.getTime()
  return Math.max(0, Math.round(ms / (1000 * 60 * 60 * 24)))
}

function isWeekend(date: Date): boolean {
  const day = date.getDay()
  return day === 5 || day === 6 // Fri, Sat treated as weekend rates
}

export interface PriceBreakdown {
  nights: number
  baseTotal: number
  cleaningFee: number
  taxesAmount: number
  securityDeposit: number
  grandTotal: number // excludes refundable security deposit
  payableTotal: number // includes security deposit
}

/**
 * Calculate a nightly price breakdown, applying weekend pricing per-night.
 */
export function calculatePrice(
  villa: Pick<
    Villa,
    'price_per_night' | 'weekend_price' | 'cleaning_fee' | 'taxes' | 'security_deposit'
  >,
  checkIn: Date,
  checkOut: Date
): PriceBreakdown {
  const nights = nightsBetween(checkIn, checkOut)
  let baseTotal = 0
  const cursor = new Date(checkIn)
  for (let i = 0; i < nights; i++) {
    const weekendRate = villa.weekend_price ?? villa.price_per_night
    baseTotal += isWeekend(cursor) ? weekendRate : villa.price_per_night
    cursor.setDate(cursor.getDate() + 1)
  }

  const cleaningFee = nights > 0 ? villa.cleaning_fee : 0
  const taxableBase = baseTotal + cleaningFee
  const taxesAmount = Math.round((taxableBase * (villa.taxes || 0)) / 100)
  const grandTotal = taxableBase + taxesAmount
  const securityDeposit = nights > 0 ? villa.security_deposit : 0

  return {
    nights,
    baseTotal,
    cleaningFee,
    taxesAmount,
    securityDeposit,
    grandTotal,
    payableTotal: grandTotal + securityDeposit,
  }
}

export function eachDateInRange(start: Date, end: Date): Date[] {
  const dates: Date[] = []
  const cursor = new Date(start)
  while (cursor < end) {
    dates.push(new Date(cursor))
    cursor.setDate(cursor.getDate() + 1)
  }
  return dates
}

/** Returns true if two [start,end) ranges overlap. */
export function rangesOverlap(
  aStart: Date,
  aEnd: Date,
  bStart: Date,
  bEnd: Date
): boolean {
  return aStart < bEnd && aEnd > bStart
}

export function statusColor(status: string): string {
  switch (status) {
    case 'confirmed':
    case 'paid':
      return 'bg-emerald-100 text-emerald-700 border-emerald-200'
    case 'pending':
    case 'unpaid':
      return 'bg-amber-100 text-amber-700 border-amber-200'
    case 'rejected':
    case 'cancelled':
      return 'bg-red-100 text-red-700 border-red-200'
    case 'refunded':
      return 'bg-blue-100 text-blue-700 border-blue-200'
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200'
  }
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}
