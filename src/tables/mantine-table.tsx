import { useMemo, useState } from 'react'
import { ActionIcon, Button, Group, Modal, Stack, Table, TextInput, Title } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { Pencil, Trash2 } from 'lucide-react'

import { useBookingStore, type Booking } from '#/store'
import HookForm from '#/forms/hook-form'

export default function MantineTable() {
  const { bookings, removeBooking } = useBookingStore()
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<Booking | null>(null)
  const [opened, setOpened] = useState(false)
  const filtered = useMemo(() => bookings.filter((item) => item.phone.includes(query)), [bookings, query])
  const [deleting, setDeleting] = useState<Booking | null>(null)
  return <Stack><Group justify="space-between"><Title order={2}>Записи клиентов</Title><TextInput placeholder="Поиск по телефону" value={query} onChange={(e) => setQuery(e.currentTarget.value)} /></Group><Table striped withTableBorder><Table.Thead><Table.Tr><Table.Th>Телефон</Table.Th><Table.Th>Дата рождения</Table.Th><Table.Th>Дата записи</Table.Th><Table.Th>Время</Table.Th><Table.Th>Оплата</Table.Th><Table.Th>Терапевт</Table.Th><Table.Th /></Table.Tr></Table.Thead><Table.Tbody>{filtered.map((item) => <Table.Tr key={item.id}><Table.Td>{item.phone}</Table.Td><Table.Td>{item.birthDate.split('-').reverse().join('.')}</Table.Td><Table.Td>{item.bookingDate.split('-').reverse().join('.')}</Table.Td><Table.Td>{item.bookingTime}</Table.Td><Table.Td>{item.paymentType === 'card' ? 'Карта' : 'Наличные'}</Table.Td><Table.Td>{item.therapist || '—'}</Table.Td><Table.Td><Group gap="xs"><ActionIcon variant="subtle" aria-label="Изменить" title="Изменить" onClick={() => { setEditing(item); setOpened(true) }}><Pencil size={16} /></ActionIcon><ActionIcon color="red" variant="subtle" aria-label="Удалить" title="Удалить" onClick={() => setDeleting(item)}><Trash2 size={16} /></ActionIcon></Group></Table.Td></Table.Tr>)}</Table.Tbody></Table><Modal opened={!!deleting} onClose={() => setDeleting(null)} title="Удалить запись?"> <Stack><div>{deleting?.phone}</div><Group justify="flex-end"><Button variant="default" onClick={() => setDeleting(null)}>Отмена</Button><Button color="red" onClick={() => { if (deleting) { removeBooking(deleting.id); notifications.show({ title: 'Удалено', message: 'Запись удалена', color: 'green' }); setDeleting(null) } }}>Удалить</Button></Group></Stack></Modal><Modal opened={opened} onClose={() => setOpened(false)} title="Редактирование записи"><HookForm initialValues={editing ?? undefined} onSaved={() => { setOpened(false); setEditing(null) }} /></Modal></Stack>
}

