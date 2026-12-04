import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { App, Button, ConfigProvider, Drawer, Layout, Space, Typography, notification } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import ruLocale from 'antd/locale/ru_RU'
import 'antd/dist/antd.css'
import AntdForm from '#/forms/antd-form'
import AntdTable, { type BookingRow } from '#/tables/antd-table'

export const Route = createFileRoute('/ant-design')({ component: Page })

const initial: BookingRow[] = [
  { key: '1', phone: '+79990001111', birthDate: '2000-12-05', bookingDate: '2026-11-13', bookingTime: '10:15', paymentType: 'cash' },
]

function Page() {
  const [api, holder] = notification.useNotification()
  const [rows, setRows] = useState(initial)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<BookingRow>()
  const save = (values: Omit<BookingRow, 'key'>) => {
    setRows(current => editing ? current.map(row => row.key === editing.key ? { ...values, key: row.key } : row) : [...current, { ...values, key: crypto.randomUUID() }])
    setOpen(false)
    api.success({ title: editing ? 'Запись изменена' : 'Запись добавлена' })
  }
  return <ConfigProvider locale={ruLocale} theme={{ zeroRuntime: true, token: { colorPrimary: '#2563eb', colorBgLayout: '#f3f5f8', borderRadius: 8, colorText: '#172033' } }}><App><Layout style={{ minHeight: '100vh', background: '#f3f5f8' }}><Layout.Header style={{ height: 'auto', lineHeight: 1, padding: '18px 32px', background: '#ffffff', borderBottom: '1px solid #d8dee8' }}><div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Space orientation="vertical" size={2}><Typography.Title level={3} style={{ margin: 0, color: '#172033' }}>Записи клиентов</Typography.Title><Typography.Text type="secondary">Управление приёмами</Typography.Text></Space><Button type="primary" size="large" icon={<PlusOutlined />} onClick={() => { setEditing(undefined); setOpen(true) }}>Добавить запись</Button></div></Layout.Header><Layout.Content style={{ padding: '28px 32px', background: '#f3f5f8' }}><main style={{ maxWidth: 1120, margin: '0 auto', padding: 20, background: '#ffffff', border: '1px solid #d8dee8', borderRadius: 8 }}>{holder}<AntdTable data={rows} onEdit={row => { setEditing(row); setOpen(true) }} onDelete={key => { setRows(current => current.filter(row => row.key !== key)); api.success({ title: 'Запись удалена' }) }} /></main><Drawer open={open} size="large" onClose={() => setOpen(false)} title={editing ? 'Редактирование записи' : 'Новая запись'} destroyOnHidden><AntdForm initialValues={editing} onSubmit={save} onCancel={() => setOpen(false)} /></Drawer></Layout.Content></Layout></App></ConfigProvider>
}
