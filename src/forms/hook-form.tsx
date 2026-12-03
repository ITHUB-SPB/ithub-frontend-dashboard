import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Checkbox, Divider, Group, Select, SimpleGrid, Stack, TextInput } from '@mantine/core'
import { clinics, createBookingSchema, emptyBooking, paymentOptions, therapists, type BookingValues } from '#/schema'

type HookFormProps = {
  initialValues?: BookingValues
  onSubmit: (values: BookingValues) => void
  onCancel: () => void
}

export default function HookForm({ initialValues, onSubmit, onCancel }: HookFormProps) {
  const { register, control, handleSubmit, formState: { errors } } = useForm<BookingValues>({
    resolver: zodResolver(createBookingSchema),
    defaultValues: initialValues ?? emptyBooking,
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Stack gap="lg">
        <Divider label="Личные данные" labelPosition="left" />
        <SimpleGrid cols={2}>
          <TextInput label="Имя" withAsterisk error={errors.firstName?.message} {...register('firstName')} />
          <TextInput label="Фамилия" withAsterisk error={errors.lastName?.message} {...register('lastName')} />
          <TextInput label="Email" type="email" placeholder="name@example.com" withAsterisk error={errors.email?.message} {...register('email')} />
          <TextInput label="Телефон" type="tel" placeholder="+79991234567" withAsterisk error={errors.phone?.message} {...register('phone')} />
          <TextInput label="Дата рождения" type="date" withAsterisk error={errors.birthDate?.message} {...register('birthDate')} />
        </SimpleGrid>
        <Divider label="Адрес и страховка" labelPosition="left" />
        <SimpleGrid cols={2}>
          <TextInput label="Адрес" placeholder="Улица, дом, квартира" withAsterisk error={errors.address?.message} {...register('address')} />
          <TextInput label="Почтовый индекс" inputMode="numeric" placeholder="191011" withAsterisk error={errors.zipCode?.message} {...register('zipCode')} />
          <TextInput label="Город" error={errors.city?.message} {...register('city')} />
          <TextInput label="Страна" error={errors.country?.message} {...register('country')} />
          <TextInput label="Номер полиса" description="Необязательно" error={errors.policyNumber?.message} {...register('policyNumber')} />
          <TextInput label="Страховая компания" description="Необязательно" error={errors.insuranceCompany?.message} {...register('insuranceCompany')} />
        </SimpleGrid>
        <Divider label="Детали приёма" labelPosition="left" />
        <SimpleGrid cols={2}>
          <Controller name="clinic" control={control} render={({ field }) => (
            <Select {...field} onChange={(value) => field.onChange(value ?? '')} label="Клиника" placeholder="Выберите клинику" data={clinics} withAsterisk error={errors.clinic?.message} />
          )} />
          <Controller name="therapist" control={control} render={({ field }) => (
            <Select {...field} onChange={(value) => field.onChange(value ?? '')} label="Терапевт" placeholder="Выберите терапевта" data={therapists} withAsterisk error={errors.therapist?.message} />
          )} />
          <TextInput label="Дата приёма" type="date" withAsterisk error={errors.bookingDate?.message} {...register('bookingDate')} />
          <TextInput label="Время приёма" type="time" withAsterisk error={errors.bookingTime?.message} {...register('bookingTime')} />
          <Controller name="paymentType" control={control} render={({ field }) => (
            <Select {...field} onChange={(value) => field.onChange(value ?? '')} label="Способ оплаты" data={paymentOptions} withAsterisk error={errors.paymentType?.message} />
          )} />
        </SimpleGrid>
        <Controller name="agreement" control={control} render={({ field: { value, onChange, ...field } }) => (
          <Checkbox {...field} checked={value} onChange={(event) => onChange(event.currentTarget.checked)} label="Пациент согласен с условиями записи" error={errors.agreement?.message} />
        )} />
        <Controller name="reminder" control={control} render={({ field: { value, onChange, ...field } }) => (
          <Checkbox {...field} checked={value} onChange={(event) => onChange(event.currentTarget.checked)} label="Напомнить по SMS за 24 часа до приёма" />
        )} />
        <Group justify="flex-end">
          <Button variant="default" onClick={onCancel}>Отмена</Button>
          <Button type="submit">{initialValues ? 'Сохранить изменения' : 'Добавить запись'}</Button>
        </Group>
      </Stack>
    </form>
  )
}
