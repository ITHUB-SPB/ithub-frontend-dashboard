import { ActionIcon, Group, Table, Text, Tooltip } from '@mantine/core'
import { Pencil, Trash2 } from 'lucide-react'
import { formatDate, type Booking } from '#/schema'

type MantineTableProps = {
  bookings: Booking[]
  onEdit: (booking: Booking) => void
  onDelete: (booking: Booking) => void
}

export default function MantineTable({ bookings, onEdit, onDelete }: MantineTableProps) {
  return (
    <Table.ScrollContainer minWidth={1900}>
      <Table highlightOnHover verticalSpacing="md" horizontalSpacing="md">
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Пациент</Table.Th>
            <Table.Th>Контакты</Table.Th>
            <Table.Th>Дата рождения</Table.Th>
            <Table.Th>Адрес</Table.Th>
            <Table.Th>Страховка</Table.Th>
            <Table.Th>Клиника</Table.Th>
            <Table.Th>Терапевт</Table.Th>
            <Table.Th>Дата приёма</Table.Th>
            <Table.Th>Время</Table.Th>
            <Table.Th>Оплата</Table.Th>
            <Table.Th>Согласие / SMS</Table.Th>
            <Table.Th>Действия</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {bookings.map((booking) => (
            <Table.Tr key={booking.id}>
              <Table.Td><Text size="sm" fw={500}>{booking.lastName} {booking.firstName}</Text></Table.Td>
              <Table.Td><Text size="sm">{booking.phone}</Text><Text size="xs" c="dimmed">{booking.email}</Text></Table.Td>
              <Table.Td>{formatDate(booking.birthDate)}</Table.Td>
              <Table.Td><Text size="sm">{booking.address}</Text><Text size="xs" c="dimmed">{[booking.zipCode, booking.city, booking.country].filter(Boolean).join(', ')}</Text></Table.Td>
              <Table.Td><Text size="sm">{booking.policyNumber || '—'}</Text><Text size="xs" c="dimmed">{booking.insuranceCompany || '—'}</Text></Table.Td>
              <Table.Td>{booking.clinic}</Table.Td>
              <Table.Td>{booking.therapist}</Table.Td>
              <Table.Td>{formatDate(booking.bookingDate)}</Table.Td>
              <Table.Td>{booking.bookingTime}</Table.Td>
              <Table.Td>{booking.paymentType === 'cash' ? 'Наличные' : 'Карта'}</Table.Td>
              <Table.Td>{booking.agreement ? 'Да' : 'Нет'} / {booking.reminder ? 'Да' : 'Нет'}</Table.Td>
              <Table.Td>
                <Group gap="xs" wrap="nowrap">
                  <Tooltip label="Редактировать"><ActionIcon variant="subtle" aria-label={`Редактировать: ${booking.lastName} ${booking.firstName}`} onClick={() => onEdit(booking)}><Pencil size={17} /></ActionIcon></Tooltip>
                  <Tooltip label="Удалить"><ActionIcon variant="subtle" color="red" aria-label={`Удалить: ${booking.lastName} ${booking.firstName}`} onClick={() => onDelete(booking)}><Trash2 size={17} /></ActionIcon></Tooltip>
                </Group>
              </Table.Td>
            </Table.Tr>
          ))}
          {bookings.length === 0 && <Table.Tr><Table.Td colSpan={12}><Text ta="center" c="dimmed" py="xl">Записей пока нет. Добавьте первую запись на приём.</Text></Table.Td></Table.Tr>}
        </Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  )
}
