import { Button, Checkbox, DatePicker, Divider, Form, Input, Select, Space, TimePicker } from 'antd'
import type { Rule } from 'antd/es/form'
import dayjs, { type Dayjs } from 'dayjs'
import { clinics, createBookingSchema, emptyBooking, paymentOptions, therapists, type BookingValues } from '#/schema'

type AntdFormValues = Omit<BookingValues, 'birthDate' | 'bookingDate' | 'bookingTime'> & {
  birthDate: Dayjs | null
  bookingDate: Dayjs | null
  bookingTime: Dayjs | null
}

type AntdFormProps = {
  initialValues?: BookingValues
  onSubmit: (values: BookingValues) => void
  onCancel: () => void
}

function rulesFor(name: keyof BookingValues): Rule[] {
  return [{
    validator: async (_, value: unknown) => {
      const normalized = dayjs.isDayjs(value)
        ? value.format(name === 'bookingTime' ? 'HH:mm' : 'YYYY-MM-DD')
        : value ?? (name === 'agreement' ? false : '')
      const result = createBookingSchema.shape[name].safeParse(normalized)
      if (!result.success) throw new Error(result.error.issues[0].message)
    },
  }]
}

export default function AntdForm({ initialValues, onSubmit, onCancel }: AntdFormProps) {
  const values = initialValues ?? emptyBooking

  function submit(formValues: AntdFormValues) {
    onSubmit(createBookingSchema.parse({
      ...formValues,
      birthDate: formValues.birthDate?.format('YYYY-MM-DD'),
      bookingDate: formValues.bookingDate?.format('YYYY-MM-DD'),
      bookingTime: formValues.bookingTime?.format('HH:mm'),
    }))
  }

  return (
    <Form<AntdFormValues>
      layout="vertical"
      requiredMark
      noValidate
      onFinish={submit}
      scrollToFirstError
      initialValues={{
        ...values,
        birthDate: values.birthDate ? dayjs(values.birthDate) : null,
        bookingDate: values.bookingDate ? dayjs(values.bookingDate) : null,
        bookingTime: values.bookingTime ? dayjs(`2000-01-01T${values.bookingTime}`) : null,
      }}
    >
      <Divider titlePlacement="left">Личные данные</Divider>
      <div className="form-grid">
        <Form.Item label="Имя" name="firstName" required rules={rulesFor('firstName')}><Input /></Form.Item>
        <Form.Item label="Фамилия" name="lastName" required rules={rulesFor('lastName')}><Input /></Form.Item>
        <Form.Item label="Email" name="email" required rules={rulesFor('email')}><Input type="email" placeholder="name@example.com" /></Form.Item>
        <Form.Item label="Телефон" name="phone" required rules={rulesFor('phone')}><Input type="tel" placeholder="+79991234567" /></Form.Item>
        <Form.Item label="Дата рождения" name="birthDate" required rules={rulesFor('birthDate')}><DatePicker format="DD.MM.YYYY" placeholder="Выберите дату" style={{ width: '100%' }} /></Form.Item>
      </div>
      <Divider titlePlacement="left">Адрес и страховка</Divider>
      <div className="form-grid">
        <Form.Item label="Адрес" name="address" required rules={rulesFor('address')}><Input placeholder="Улица, дом, квартира" /></Form.Item>
        <Form.Item label="Почтовый индекс" name="zipCode" required rules={rulesFor('zipCode')}><Input inputMode="numeric" placeholder="191011" /></Form.Item>
        <Form.Item label="Город" name="city"><Input /></Form.Item>
        <Form.Item label="Страна" name="country"><Input /></Form.Item>
        <Form.Item label="Номер полиса" name="policyNumber"><Input placeholder="Необязательно" /></Form.Item>
        <Form.Item label="Страховая компания" name="insuranceCompany"><Input placeholder="Необязательно" /></Form.Item>
      </div>
      <Divider titlePlacement="left">Детали приёма</Divider>
      <div className="form-grid">
        <Form.Item label="Клиника" name="clinic" required rules={rulesFor('clinic')}><Select placeholder="Выберите клинику" options={clinics.map((label) => ({ label, value: label }))} /></Form.Item>
        <Form.Item label="Терапевт" name="therapist" required rules={rulesFor('therapist')}><Select placeholder="Выберите терапевта" options={therapists.map((label) => ({ label, value: label }))} /></Form.Item>
        <Form.Item label="Дата приёма" name="bookingDate" required rules={rulesFor('bookingDate')}><DatePicker format="DD.MM.YYYY" placeholder="Выберите дату" style={{ width: '100%' }} /></Form.Item>
        <Form.Item label="Время приёма" name="bookingTime" required rules={rulesFor('bookingTime')}><TimePicker format="HH:mm" placeholder="Выберите время" style={{ width: '100%' }} /></Form.Item>
        <Form.Item label="Способ оплаты" name="paymentType" required rules={rulesFor('paymentType')}><Select options={paymentOptions} /></Form.Item>
      </div>
      <Form.Item name="agreement" valuePropName="checked" rules={rulesFor('agreement')}><Checkbox>Пациент согласен с условиями записи</Checkbox></Form.Item>
      <Form.Item name="reminder" valuePropName="checked"><Checkbox>Напомнить по SMS за 24 часа до приёма</Checkbox></Form.Item>
      <div className="form-actions">
        <Space><Button onClick={onCancel}>Отмена</Button><Button type="primary" htmlType="submit">{initialValues ? 'Сохранить изменения' : 'Добавить запись'}</Button></Space>
      </div>
    </Form>
  )
}
