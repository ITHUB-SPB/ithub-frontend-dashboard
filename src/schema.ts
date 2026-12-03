import dayjs from 'dayjs'
import { z } from 'zod'

export const clinics = ['Центральная клиника', 'Клиника на Петроградской', 'Клиника на Московской']
export const therapists = ['Анна Смирнова', 'Дмитрий Волков', 'Елена Соколова']
export const paymentOptions = [
  { value: 'cash', label: 'Наличные' },
  { value: 'card', label: 'Карта' },
]

export const createBookingSchema = z.object({
  firstName: z.string().trim().min(1, 'Введите имя').max(80, 'Не более 80 символов'),
  lastName: z.string().trim().min(1, 'Введите фамилию').max(80, 'Не более 80 символов'),
  email: z.string().trim().email('Введите корректный email'),
  phone: z.string().regex(/^\+7\d{10}$/, 'Используйте формат +79991234567'),
  birthDate: z.iso.date('Укажите дату рождения').refine(
    (value) => value >= '1900-01-01' && value <= dayjs().format('YYYY-MM-DD'),
    'Дата рождения должна быть между 1900 годом и сегодняшним днём',
  ),
  address: z.string().trim().min(1, 'Введите адрес'),
  zipCode: z.string().regex(/^\d{6}$/, 'Индекс должен содержать 6 цифр'),
  city: z.string().trim(),
  country: z.string().trim(),
  policyNumber: z.string().trim(),
  insuranceCompany: z.string().trim(),
  clinic: z.string().refine((value) => clinics.includes(value), 'Выберите клинику'),
  therapist: z.string().refine((value) => therapists.includes(value), 'Выберите терапевта'),
  bookingDate: z.iso.date('Выберите дату приёма'),
  bookingTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Выберите время приёма'),
  paymentType: z.enum(['cash', 'card'], 'Выберите способ оплаты'),
  agreement: z.boolean().refine((value) => value, 'Подтвердите согласие с условиями записи'),
  reminder: z.boolean(),
})

export type BookingValues = z.infer<typeof createBookingSchema>
export type Booking = BookingValues & { id: string }

export const emptyBooking: BookingValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  birthDate: '',
  address: '',
  zipCode: '',
  city: '',
  country: '',
  policyNumber: '',
  insuranceCompany: '',
  clinic: '',
  therapist: '',
  bookingDate: '',
  bookingTime: '',
  paymentType: 'card',
  agreement: false,
  reminder: false,
}

export function formatDate(value: string) {
  return dayjs(value).format('DD.MM.YYYY')
}
