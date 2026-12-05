import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Checkbox, Group, Radio, Select, Stack, TextInput } from '@mantine/core'
import { DatePickerInput } from '@mantine/dates'
import { notifications } from '@mantine/notifications'
import { bookingSchema, bookingSchemaFor, today } from '#/schema'
import { useBookingStore, type Booking } from '#/store'
import * as z from 'zod'

export type BookingFormValues = z.infer<typeof bookingSchema>
type Props = { initialValues?: Booking; onSaved?: () => void }

export default function HookForm({ initialValues, onSaved }: Props) {
  const addBooking = useBookingStore((state) => state.addBooking)
  const updateBooking = useBookingStore((state) => state.updateBooking)
  const [step, setStep] = useState(0)
  const form = useForm<BookingFormValues>({ resolver: zodResolver(bookingSchemaFor(initialValues?.bookingDate)), defaultValues: { phone: '', birthDate: '', bookingDate: today(), bookingTime: '', paymentType: 'cash', ...initialValues, therapist: initialValues?.therapist ?? '' } })
  const submit = (values: BookingFormValues) => { if (initialValues) { updateBooking(initialValues.id, values) } else addBooking(values); notifications.show({ title: 'Готово', message: initialValues ? 'Запись изменена' : 'Запись добавлена', color: 'green' }); onSaved?.() }
  const next = async () => { const fields = step === 0 ? ['phone', 'birthDate'] as const : ['bookingDate', 'bookingTime'] as const; if (await form.trigger(fields)) setStep(step + 1) }
  return <form onSubmit={form.handleSubmit(submit)}><Stack gap="md">
    {step === 0 && <><TextInput label="Телефон" placeholder="+7XXXXXXXXXX" {...form.register('phone')} error={form.formState.errors.phone?.message} /><Controller name="birthDate" control={form.control} render={({ field }) => <DatePickerInput label="Дата рождения" valueFormat="DD.MM.YYYY" value={field.value || null} onChange={(value) => field.onChange(value ?? '')} maxDate={today()} error={form.formState.errors.birthDate?.message} />} /><Button type="button" onClick={next}>Далее</Button></>}
    {step === 1 && <><Controller name="bookingDate" control={form.control} render={({ field }) => <DatePickerInput label="Дата записи" valueFormat="DD.MM.YYYY" value={field.value || null} onChange={(value) => field.onChange(value ?? '')} minDate={initialValues?.bookingDate && initialValues.bookingDate < today() ? initialValues.bookingDate : today()} error={form.formState.errors.bookingDate?.message} />} /><TextInput type="time" label="Время записи" {...form.register('bookingTime')} error={form.formState.errors.bookingTime?.message} /><Group><Button type="button" variant="default" onClick={() => setStep(0)}>Назад</Button><Button type="button" onClick={next}>Далее</Button></Group></>}
    {step === 2 && <><Controller name="therapist" control={form.control} render={({ field }) => <Select label="Терапевт" placeholder="Выберите терапевта" data={['Терапевт 1', 'Терапевт 2']} value={field.value || null} onChange={(value) => field.onChange(value ?? '')} error={form.formState.errors.therapist?.message} />} /><Controller name="paymentType" control={form.control} render={({ field }) => <Radio.Group label="Способ оплаты" value={field.value} onChange={field.onChange} error={form.formState.errors.paymentType?.message}><Group mt="xs"><Radio value="cash" label="Наличные" /><Radio value="card" label="Карта" /></Group></Radio.Group>} /><Checkbox label="Согласен получать уведомления" defaultChecked /><Group><Button type="button" variant="default" onClick={() => setStep(1)}>Назад</Button><Button type="submit">Сохранить</Button></Group></>}
  </Stack></form>
}
