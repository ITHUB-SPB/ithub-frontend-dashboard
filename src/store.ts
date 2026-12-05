import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Booking = {
  id: string
  phone: string
  birthDate: string
  bookingDate: string
  bookingTime: string
  paymentType: 'cash' | 'card'
  therapist?: string
}

export const initialBookings: Booking[] = [
  { id: '1', phone: '+79990001111', birthDate: '2000-12-05', bookingDate: '2026-11-13', bookingTime: '10:15', paymentType: 'cash' },
  { id: '2', phone: '+79990001112', birthDate: '1998-02-05', bookingDate: '2026-11-14', bookingTime: '12:20', paymentType: 'cash' },
  { id: '3', phone: '+79990001113', birthDate: '2001-07-08', bookingDate: '2026-11-14', bookingTime: '14:00', paymentType: 'card' },
]

type BookingStore = {
  bookings: Booking[]
  addBooking: (booking: Omit<Booking, 'id'>) => void
  updateBooking: (id: string, booking: Omit<Booking, 'id'>) => void
  removeBooking: (id: string) => void
}

export const useBookingStore = create<BookingStore>()(persist((set) => ({
  bookings: initialBookings,
  addBooking: (booking) => set((state) => ({ bookings: [...state.bookings, { ...booking, id: crypto.randomUUID() }] })),
  updateBooking: (id, booking) => set((state) => ({ bookings: state.bookings.map((item) => item.id === id ? { ...booking, id } : item) })),
  removeBooking: (id) => set((state) => ({ bookings: state.bookings.filter((item) => item.id !== id) })),
}), { name: 'admin-bookings' }))

type FormStore = { currentStep: number; agreement: boolean; bookingDate: string; bookingTime?: string; setBookingDate: (value: string) => void; setBookingTime: (value: string) => void; setCurrentStep: (value: number) => void }
export const useFormStore = create<FormStore>()(persist((set) => ({
  agreement: true,
  bookingDate: new Date().toISOString().split('T')[0],
  currentStep: 0,
  setBookingDate: (bookingDate) => set({ bookingDate }),
  setBookingTime: (bookingTime) => set({ bookingTime }),
  setCurrentStep: (currentStep) => set({ currentStep }),
}), { name: 'booking_form' }))
