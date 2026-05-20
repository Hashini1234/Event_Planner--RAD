export type Role = 'customer' | 'vendor' | 'admin'

export type EventType =
  | 'Wedding'
  | 'Engagement'
  | 'Birthday'
  | 'Corporate Event'
  | 'Anniversary'
  | 'Other'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  avatar?: string
  isEmailVerified: boolean
}

export interface Vendor {
  id: string
  name: string
  category: string
  city: string
  rating: number
  reviews: number
  startingPrice: number
  verified: boolean
  image: string
  tags: string[]
}

export interface EventPlan {
  id: string
  title: string
  type: EventType
  date: string
  venue: string
  budget: number
  spent: number
  guests: number
  status: 'planning' | 'confirmed' | 'completed'
}

export interface Booking {
  id: string
  eventTitle: string
  vendorName: string
  amount: number
  status: 'pending' | 'accepted' | 'rejected' | 'paid' | 'completed'
  date: string
}

export interface Guest {
  id: string
  name: string
  email: string
  phone: string
  group: string
  rsvp: 'pending' | 'accepted' | 'declined'
  checkedIn: boolean
}
