export type BookingStatus = 'pending' | 'confirmed' | 'rejected' | 'cancelled'
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded'
export type UserRole = 'admin' | 'customer'
export type VillaStatus = 'active' | 'inactive'

export interface NearbyAttraction {
  name: string
  distance: string
  type: string
}

export interface Villa {
  id: string
  villa_name: string
  tagline: string | null
  description: string | null
  short_description: string | null
  location: string | null
  price_per_night: number
  weekend_price: number | null
  holiday_price: number | null
  cleaning_fee: number
  security_deposit: number
  taxes: number
  max_guests: number
  bedrooms: number
  bathrooms: number
  area: string | null
  check_in_time: string | null
  check_out_time: string | null
  amenities: string[]
  house_rules: string[]
  nearby_attractions: NearbyAttraction[]
  featured_image: string | null
  gallery_images: string[]
  status: VillaStatus
  created_at: string
}

export interface Profile {
  id: string
  full_name: string | null
  email: string | null
  phone: string | null
  role: UserRole
  created_at: string
}

export interface Booking {
  id: string
  villa_id: string
  customer_id: string
  check_in: string
  check_out: string
  total_amount: number
  guests: number
  booking_status: BookingStatus
  payment_status: PaymentStatus
  special_request: string | null
  created_at: string
}

export interface BookingWithRelations extends Booking {
  villa?: Villa | null
  customer?: Profile | null
}

export interface BlockedDate {
  id: string
  villa_id: string
  start_date: string
  end_date: string
  reason: string | null
  created_at: string
}

export interface Contact {
  id: string
  name: string
  email: string
  phone: string | null
  message: string
  created_at: string
}

export interface Review {
  id: string
  villa_id: string
  customer_id: string
  rating: number
  review: string | null
  created_at: string
}

export interface ReviewWithProfile extends Review {
  customer?: Pick<Profile, 'full_name'> | null
  villa?: Pick<Villa, 'villa_name'> | null
}

type Row<T> = T
type Insert<T> = Partial<T>
type Update<T> = Partial<T>

export interface Database {
  public: {
    Tables: {
      profiles: { Row: Row<Profile>; Insert: Insert<Profile>; Update: Update<Profile> }
      villas: { Row: Row<Villa>; Insert: Insert<Villa>; Update: Update<Villa> }
      bookings: { Row: Row<Booking>; Insert: Insert<Booking>; Update: Update<Booking> }
      blocked_dates: { Row: Row<BlockedDate>; Insert: Insert<BlockedDate>; Update: Update<BlockedDate> }
      contacts: { Row: Row<Contact>; Insert: Insert<Contact>; Update: Update<Contact> }
      reviews: { Row: Row<Review>; Insert: Insert<Review>; Update: Update<Review> }
    }
    Views: Record<string, never>
    Functions: {
      is_admin: { Args: Record<string, never>; Returns: boolean }
    }
  }
}
