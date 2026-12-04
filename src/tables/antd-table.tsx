import { useState } from 'react'
import { Button, ConfigProvider, DatePicker, Drawer, Form, Input, Modal, Select, Space, Table, Typography, notification, type TableColumnsType } from 'antd'
import ruRU from 'antd/locale/ru_RU'
import dayjs, { type Dayjs } from 'dayjs'
import 'dayjs/locale/ru'
import { useBookingStore, type Booking } from '#/store'

dayjs.locale('ru')

type FormValues = {
  phone: string
  birthDate: Dayjs
  bookingDate: Dayjs
  bookingTime: string
  paymentType: Booking['paymentType']
}

export default function AntdTable() {
  const { bookings, addBooking, updateBooking, removeBooking } = useBookingStore()
  const [api, context] = notification.useNotification()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Booking | null>(null)
  const [form] = Form.useForm<FormValues>()

  const close = () => { setOpen(false); setEditing(null); form.resetFields() }
  const edit = (booking: Booking) => {
    setEditing(booking)
    form.setFieldsValue({ ...booking, birthDate: dayjs(booking.birthDate), bookingDate: dayjs(booking.bookingDate) })
    setOpen(true)
  }
  const save = async () => {
    try {
      const values = await form.validateFields()
      const booking = {
        phone: values.phone,
        birthDate: values.birthDate.format('YYYY-MM-DD'),
        bookingDate: values.bookingDate.format('YYYY-MM-DD'),
        bookingTime: values.bookingTime,
        paymentType: values.paymentType,
      }
      if (editing) updateBooking(editing.id, booking)
      else addBooking(booking)
      api.success({ message: editing ? 'Запись изменена' : 'Запись добавлена' })
      close()
    } catch {
      // Form.Item displays field errors.
    }
  }

  const columns: TableColumnsType<Booking> = [
    { title: 'Телефон', dataIndex: 'phone', sorter: (a, b) => a.phone.localeCompare(b.phone) },
    { title: 'Дата рождения', dataIndex: 'birthDate', sorter: (a, b) => a.birthDate.localeCompare(b.birthDate), render: (value: string) => dayjs(value).format('DD.MM.YYYY') },
    { title: 'Дата записи', dataIndex: 'bookingDate', sorter: (a, b) => a.bookingDate.localeCompare(b.bookingDate), render: (value: string) => dayjs(value).format('DD.MM.YYYY') },
    { title: 'Время', dataIndex: 'bookingTime' },
    { title: 'Оплата', dataIndex: 'paymentType', filters: [{ text: 'Карта', value: 'card' }, { text: 'Наличные', value: 'cash' }], onFilter: (value, record) => record.paymentType === value, render: (value: string) => value === 'card' ? 'Карта' : 'Наличные' },
    { title: 'Действия', render: (_, booking) => <Space><Button onClick={() => edit(booking)}>Изменить</Button><Button danger onClick={() => Modal.confirm({ title: 'Удалить запись?', okText: 'Удалить', cancelText: 'Отмена', okButtonProps: { danger: true }, onOk: () => { removeBooking(booking.id); api.success({ message: 'Запись удалена' }) } })}>Удалить</Button></Space> },
  ]

  return <ConfigProvider locale={ruRU} theme={{ token: { colorPrimary: '#7046bd', borderRadius: 6 } }}>
    <div className="antd-page" style={{ padding: 24 }}>
      {context}
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Typography.Title level={2}>Записи клиентов</Typography.Title>
        <Button type="primary" onClick={() => { setEditing(null); form.resetFields(); setOpen(true) }}>Добавить запись</Button>
        <Table rowKey="id" dataSource={bookings} columns={columns} pagination={{ pageSize: 5 }} />
      </Space>
      <Drawer title={editing ? 'Редактирование записи' : 'Новая запись'} open={open} onClose={close} footer={<Space><Button onClick={close}>Отмена</Button><Button type="primary" onClick={save}>Сохранить</Button></Space>}>
        <Form form={form} layout="vertical">
          <Form.Item name="phone" label="Телефон" rules={[{ required: true, message: 'Укажите телефон' }, { pattern: /^\+7\d{10}$/, message: 'Формат: +7XXXXXXXXXX' }]}><Input placeholder="+7XXXXXXXXXX" /></Form.Item>
          <Form.Item name="birthDate" label="Дата рождения" rules={[{ required: true, message: 'Укажите дату рождения' }, { validator: (_, value: Dayjs | undefined) => !value || !value.isAfter(dayjs(), 'day') ? Promise.resolve() : Promise.reject(new Error('Дата рождения не может быть в будущем')) }]}>
            <DatePicker style={{ width: '100%' }} format="DD.MM.YYYY" disabledDate={(date) => date.isAfter(dayjs(), 'day')} />
          </Form.Item>
          <Form.Item name="bookingDate" label="Дата записи" rules={[{ required: true, message: 'Укажите дату записи' }, { validator: (_, value: Dayjs | undefined) => !value || !value.isBefore(dayjs(), 'day') ? Promise.resolve() : Promise.reject(new Error('Дата записи не может быть в прошлом')) }]}>
            <DatePicker style={{ width: '100%' }} format="DD.MM.YYYY" disabledDate={(date) => date.isBefore(dayjs(), 'day')} />
          </Form.Item>
          <Form.Item name="bookingTime" label="Время" rules={[{ required: true, message: 'Укажите время' }]}><Input type="time" /></Form.Item>
          <Form.Item name="paymentType" label="Оплата" rules={[{ required: true, message: 'Выберите способ оплаты' }]}><Select options={[{ value: 'cash', label: 'Наличные' }, { value: 'card', label: 'Карта' }]} /></Form.Item>
        </Form>
      </Drawer>
    </div>
  </ConfigProvider>
}
