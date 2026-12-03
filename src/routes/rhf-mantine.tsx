import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Button, Group, MantineProvider, Modal, Stack, Text } from '@mantine/core'
import { Notifications, notifications } from '@mantine/notifications'
import { Plus } from 'lucide-react'
import HookForm from '#/forms/hook-form'
import MantineTable from '#/tables/mantine-table'
import BookingHeader from '#/components/booking-header'
import { useBookingStore } from '#/store'
import type { Booking, BookingValues } from '#/schema'

export const Route = createFileRoute('/rhf-mantine')({ component: MantinePage })

function MantinePage() {
  const { bookings, addBooking, updateBooking, deleteBooking } = useBookingStore()
  const [opened, setOpened] = useState(false)
  const [editing, setEditing] = useState<Booking | null>(null)
  const [deleting, setDeleting] = useState<Booking | null>(null)

  function openForm(booking: Booking | null = null) {
    setEditing(booking)
    setOpened(true)
  }

  function saveBooking(values: BookingValues) {
    if (editing) updateBooking(editing.id, values)
    else addBooking(values)
    setOpened(false)
    notifications.show({
      title: editing ? 'Изменения сохранены' : 'Запись добавлена',
      message: `${values.lastName} ${values.firstName} — ${editing ? 'данные обновлены' : 'пациент записан на приём'}.`,
      color: 'teal',
    })
  }

  function confirmDelete() {
    if (!deleting) return
    deleteBooking(deleting.id)
    notifications.show({ title: 'Запись удалена', message: `${deleting.lastName} ${deleting.firstName} — запись удалена из списка.`, color: 'teal' })
    setDeleting(null)
  }

  return (
    <MantineProvider theme={{ primaryColor: 'teal', defaultRadius: 'md', fontFamily: 'Inter, Arial, sans-serif' }}>
      <Notifications position="top-right" autoClose={3500} />
      <BookingHeader count={bookings.length}>
        <Button leftSection={<Plus size={18} />} onClick={() => openForm()}>Добавить запись</Button>
      </BookingHeader>
      <section className="table-panel" aria-label="Список записей на приём">
        <div className="table-panel-heading"><h2>Все записи</h2><span>Пациенты клиники</span></div>
        <MantineTable bookings={bookings} onEdit={openForm} onDelete={setDeleting} />
      </section>
      <Modal opened={opened} onClose={() => setOpened(false)} title={editing ? 'Редактирование записи' : 'Новая запись на приём'} size={760}>
        {opened && <HookForm initialValues={editing ?? undefined} onSubmit={saveBooking} onCancel={() => setOpened(false)} />}
      </Modal>
      <Modal opened={Boolean(deleting)} onClose={() => setDeleting(null)} title="Удалить запись?" size="sm" centered>
        <Stack>
          <Text size="sm">Запись пациента {deleting?.lastName} {deleting?.firstName} будет удалена из списка.</Text>
          <Group justify="flex-end">
            <Button variant="default" onClick={() => setDeleting(null)}>Отмена</Button>
            <Button color="red" onClick={confirmDelete}>Удалить</Button>
          </Group>
        </Stack>
      </Modal>
    </MantineProvider>
  )
}
