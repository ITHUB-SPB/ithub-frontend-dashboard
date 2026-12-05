import * as z from 'zod'

export const today = () => {
  const date = new Date()
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
  return local.toISOString().slice(0, 10)
}

const dateField = z.iso.date('Укажите корректную дату')

export const bookingSchema = z.object({
  phone: z.string().regex(/^\+7\d{10}$/, 'Формат: +7XXXXXXXXXX'),
  birthDate: dateField.refine((value) => value <= today(), 'Дата рождения не может быть в будущем'),
  bookingDate: dateField,
  bookingTime: z.string().min(1, 'Выберите время'),
  paymentType: z.enum(['cash', 'card'], 'Выберите способ оплаты'),
  therapist: z.string().min(1, 'Выберите терапевта'),
})

export const createBookingSchema = bookingSchema
export const createBookingStepFirstSchema = bookingSchema.pick({ phone: true, birthDate: true })
export const createBookingStepSecondSchema = bookingSchema.pick({ bookingDate: true, bookingTime: true })

export const bookingSchemaFor = (originalDate?: string) => bookingSchema.extend({
  bookingDate: dateField.refine((value) => value >= today() || value === originalDate, 'Дата записи не может быть в прошлом'),
})
