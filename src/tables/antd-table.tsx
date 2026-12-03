import { useState } from 'react'
import { Button, Input, Popconfirm, Space, Table, Tooltip, type TableColumnsType } from 'antd'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { formatDate, type Booking } from '#/schema'

type AntdTableProps = {
  bookings: Booking[]
  onEdit: (booking: Booking) => void
  onDelete: (booking: Booking) => void
}

export default function AntdTable({ bookings, onEdit, onDelete }: AntdTableProps) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const filtered = bookings.filter((booking) =>
    `${booking.lastName} ${booking.firstName}`.toLocaleLowerCase('ru').includes(search.trim().toLocaleLowerCase('ru')),
  )
  const columns: TableColumnsType<Booking> = [
    {
      title: 'Пациент',
      key: 'patient',
      fixed: 'left',
      width: 200,
      sorter: (a, b) => `${a.lastName} ${a.firstName}`.localeCompare(`${b.lastName} ${b.firstName}`, 'ru'),
      render: (_, booking) => <span className="cell-title">{booking.lastName} {booking.firstName}</span>,
    },
    {
      title: 'Контакты',
      key: 'contacts',
      width: 235,
      render: (_, booking) => <><span>{booking.phone}</span><span className="cell-caption">{booking.email}</span></>,
    },
    { title: 'Дата рождения', dataIndex: 'birthDate', width: 155, render: formatDate },
    {
      title: 'Адрес',
      key: 'address',
      width: 270,
      render: (_, booking) => <><span>{booking.address}</span><span className="cell-caption">{[booking.zipCode, booking.city, booking.country].filter(Boolean).join(', ')}</span></>,
    },
    {
      title: 'Страховка',
      key: 'insurance',
      width: 200,
      render: (_, booking) => <><span>{booking.policyNumber || '—'}</span><span className="cell-caption">{booking.insuranceCompany || '—'}</span></>,
    },
    { title: 'Клиника', dataIndex: 'clinic', width: 220 },
    { title: 'Терапевт', dataIndex: 'therapist', width: 180 },
    {
      title: 'Дата приёма',
      dataIndex: 'bookingDate',
      width: 155,
      sorter: (a, b) => a.bookingDate.localeCompare(b.bookingDate),
      render: formatDate,
    },
    { title: 'Время', dataIndex: 'bookingTime', width: 95 },
    { title: 'Оплата', dataIndex: 'paymentType', width: 110, render: (value: Booking['paymentType']) => value === 'cash' ? 'Наличные' : 'Карта' },
    { title: 'Согласие / SMS', key: 'agreement', width: 155, render: (_, booking) => `${booking.agreement ? 'Да' : 'Нет'} / ${booking.reminder ? 'Да' : 'Нет'}` },
    {
      title: 'Действия',
      key: 'actions',
      width: 110,
      fixed: 'right',
      render: (_, booking) => (
        <Space size="small">
          <Tooltip title="Редактировать"><Button type="text" icon={<EditOutlined />} aria-label={`Редактировать: ${booking.lastName} ${booking.firstName}`} onClick={() => onEdit(booking)} /></Tooltip>
          <Popconfirm title="Удалить запись?" description={`Пациент: ${booking.lastName} ${booking.firstName}`} okText="Удалить" cancelText="Отмена" okButtonProps={{ danger: true }} onConfirm={() => onDelete(booking)}>
            <Button type="text" danger icon={<DeleteOutlined />} aria-label={`Удалить: ${booking.lastName} ${booking.firstName}`} />
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <>
      <div className="table-panel-heading">
        <h2>Все записи</h2>
        <Input.Search
          aria-label="Поиск по имени или фамилии"
          placeholder="Поиск по имени или фамилии"
          allowClear
          value={search}
          onChange={(event) => { setSearch(event.target.value); setPage(1) }}
          style={{ width: 320 }}
        />
      </div>
      <Table<Booking>
        rowKey="id"
        columns={columns}
        dataSource={filtered}
        scroll={{ x: 2185 }}
        locale={{ emptyText: search ? 'По вашему запросу ничего не найдено' : 'Записей пока нет. Добавьте первую запись на приём.' }}
        pagination={{
          current: Math.min(page, Math.max(1, Math.ceil(filtered.length / pageSize))),
          pageSize,
          showSizeChanger: true,
          pageSizeOptions: [5, 10, 20],
          showTotal: (total) => `Всего записей: ${total}`,
          onChange: (nextPage, nextSize) => { setPage(nextPage); setPageSize(nextSize) },
        }}
      />
    </>
  )
}
