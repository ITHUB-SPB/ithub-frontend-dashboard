import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { App, Button, ConfigProvider, Drawer } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import ruLocale from 'antd/locale/ru_RU'
import AntdTable from '#/tables/antd-table'
import AntdForm from '#/forms/antd-form'
import BookingHeader from '#/components/booking-header'
import { useBookingStore } from '#/store'
import type { Booking, BookingValues } from '#/schema'

export const Route = createFileRoute('/ant-design')({ component: AntdPage })

function AntdPage() {
  return (
    <ConfigProvider locale={ruLocale} theme={{ token: { colorPrimary: '#18856b', borderRadius: 8, fontFamily: 'Inter, Arial, sans-serif' } }}>
      <App><AntdBookings /></App>
    </ConfigProvider>
  )
}

function AntdBookings() {
  const { notification } = App.useApp()
  const { bookings, addBooking, updateBooking, deleteBooking } = useBookingStore()
  const [opened, setOpened] = useState(false)
  const [editing, setEditing] = useState<Booking | null>(null)

  function openForm(booking: Booking | null = null) {
    setEditing(booking)
    setOpened(true)
  }

  function saveBooking(values: BookingValues) {
    if (editing) updateBooking(editing.id, values)
    else addBooking(values)
    setOpened(false)
    notification.success({
      title: editing ? 'Изменения сохранены' : 'Запись добавлена',
      description: `${values.lastName} ${values.firstName} — ${editing ? 'данные обновлены' : 'пациент записан на приём'}.`,
      duration: 3.5,
    })
  }

  function removeBooking(booking: Booking) {
    deleteBooking(booking.id)
    notification.success({ title: 'Запись удалена', description: `${booking.lastName} ${booking.firstName} — запись удалена из списка.`, duration: 3.5 })
  }

  return (
    <>
      <BookingHeader count={bookings.length}>
        <Button type="primary" size="large" icon={<PlusOutlined />} onClick={() => openForm()}>Добавить запись</Button>
      </BookingHeader>
      <section className="table-panel" aria-label="Список записей на приём">
        <AntdTable bookings={bookings} onEdit={openForm} onDelete={removeBooking} />
      </section>
      <Drawer open={opened} size={740} onClose={() => setOpened(false)} title={editing ? 'Редактирование записи' : 'Новая запись на приём'} destroyOnHidden>
        {opened && <AntdForm key={editing?.id ?? 'new'} initialValues={editing ?? undefined} onSubmit={saveBooking} onCancel={() => setOpened(false)} />}
      </Drawer>
    </>
  )
}
