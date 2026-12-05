import { useMemo, useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { createColumnHelper, createSortedRowModel, rowSortingFeature, sortFn_alphanumeric, tableFeatures, useTable, type SortingState } from '@tanstack/react-table'
import { Dialog } from '@base-ui/react/dialog'
import { AlertDialog } from '@base-ui/react/alert-dialog'
import { Toast } from '@base-ui/react/toast'
import { Input } from '@base-ui/react/input'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { bookingSchema, bookingSchemaFor, today } from '#/schema'
import { useBookingStore, type Booking } from '#/store'
import { Button } from '../components/ui/button'
import * as table from '../components/ui/table'

type BookingValues = Omit<Booking, 'id'> & { therapist: string }

const features = tableFeatures({ rowSortingFeature, sortedRowModel: createSortedRowModel(), sortFns: { alphanumeric: sortFn_alphanumeric } })
const columnHelper = createColumnHelper<typeof features, Booking>()
const columns = columnHelper.columns([
  columnHelper.accessor('phone', { header: 'Телефон', sortFn: 'alphanumeric' }),
  columnHelper.accessor('birthDate', { header: 'Дата рождения' }),
  columnHelper.accessor('bookingDate', { header: 'Дата записи', sortFn: 'alphanumeric' }),
  columnHelper.accessor('bookingTime', { header: 'Время' }),
  columnHelper.accessor('paymentType', { header: 'Оплата' }),
])

const fieldError = (errors: unknown[]) => errors.map((error) => String((error as { message?: string })?.message ?? error)).join(', ')

function BookingForm({ booking, onClose, onSaved }: { booking: Booking | null; onClose: () => void; onSaved: (message: string) => void }) {
  const [step, setStep] = useState(0)
  const addBooking = useBookingStore((state) => state.addBooking)
  const updateBooking = useBookingStore((state) => state.updateBooking)
  const form = useForm({
    defaultValues: booking ? { phone: booking.phone, birthDate: booking.birthDate, bookingDate: booking.bookingDate, bookingTime: booking.bookingTime, paymentType: booking.paymentType, therapist: booking.therapist ?? '' } : { phone: '', birthDate: '', bookingDate: today(), bookingTime: '', paymentType: 'cash' as const, therapist: '' },
    validators: { onSubmit: bookingSchemaFor(booking?.bookingDate) },
    onSubmit: ({ value }) => {
      if (booking) updateBooking(booking.id, value as BookingValues)
      else addBooking(value as BookingValues)
      onSaved(booking ? 'Запись изменена' : 'Запись добавлена')
    },
  })

  return <Dialog.Root open onOpenChange={(open) => { if (!open) onClose() }}><Dialog.Portal><Dialog.Backdrop className="booking-overlay" /><Dialog.Popup className="booking-dialog booking-popup">
      <Dialog.Title>{booking ? 'Редактирование записи' : 'Новая запись'}</Dialog.Title>
      <form onSubmit={(event) => { event.preventDefault(); event.stopPropagation(); void form.handleSubmit() }}>
        {step === 0 && <><form.Field name="phone" validators={{ onBlur: bookingSchema.shape.phone }}>{(field) => <label className="booking-field">Телефон<Input type="tel" placeholder="+7XXXXXXXXXX" value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} />{field.state.meta.errors.length > 0 && <small>{fieldError(field.state.meta.errors)}</small>}</label>}</form.Field>
        <form.Field name="birthDate" validators={{ onBlur: bookingSchema.shape.birthDate }}>{(field) => <label className="booking-field">Дата рождения<Input type="date" max={today()} value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} />{field.state.meta.errors.length > 0 && <small>{fieldError(field.state.meta.errors)}</small>}</label>}</form.Field>
        </>}
        {step === 1 && <><form.Field name="bookingDate" validators={{ onBlur: bookingSchemaFor(booking?.bookingDate).shape.bookingDate }}>{(field) => <label className="booking-field">Дата записи<Input type="date" min={booking?.bookingDate && booking.bookingDate < today() ? booking.bookingDate : today()} value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} />{field.state.meta.errors.length > 0 && <small>{fieldError(field.state.meta.errors)}</small>}</label>}</form.Field>
        <form.Field name="bookingTime" validators={{ onBlur: bookingSchema.shape.bookingTime }}>{(field) => <label className="booking-field">Время<Input type="time" value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} />{field.state.meta.errors.length > 0 && <small>{fieldError(field.state.meta.errors)}</small>}</label>}</form.Field>
        </>}
        {step === 2 && <><form.Field name="therapist" validators={{ onBlur: bookingSchema.shape.therapist }}>{(field) => <label className="booking-field">Терапевт<select value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)}><option value="">Выберите терапевта</option><option>Терапевт 1</option><option>Терапевт 2</option></select>{field.state.meta.errors.length > 0 && <small>{fieldError(field.state.meta.errors)}</small>}</label>}</form.Field>
        <form.Field name="paymentType" validators={{ onBlur: bookingSchema.shape.paymentType }}>{(field) => <label className="booking-field">Оплата<select value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value as BookingValues['paymentType'])}><option value="cash">Наличные</option><option value="card">Карта</option></select>{field.state.meta.errors.length > 0 && <small>{fieldError(field.state.meta.errors)}</small>}</label>}</form.Field>
        </>}
        <div className="booking-actions"><Button type="button" variant="outline" onClick={step ? () => setStep(step - 1) : onClose}>{step ? 'Назад' : 'Отмена'}</Button>{step < 2 ? <Button type="button" onClick={async () => { const fields = step === 0 ? ['phone', 'birthDate'] as const : ['bookingDate', 'bookingTime'] as const; const errors = await Promise.all(fields.map((field) => form.validateField(field, 'blur'))); if (errors.every((error) => error.length === 0)) setStep(step + 1) }}>Далее</Button> : <Button type="submit">Сохранить</Button>}</div>
      </form>
    </Dialog.Popup></Dialog.Portal></Dialog.Root>
}

export default function TanstackTable() { return <Toast.Provider><TanstackTableContent /></Toast.Provider> }

function TanstackTableContent() {
  const toast = Toast.useToastManager()
  const { bookings, removeBooking } = useBookingStore()
  const [query, setQuery] = useState('')
  const [sorting, setSorting] = useState<SortingState>([{ id: 'phone', desc: false }])
  const [page, setPage] = useState(1)
  const [formBooking, setFormBooking] = useState<Booking | null | undefined>(undefined)
  const [deleting, setDeleting] = useState<Booking | null>(null)
  const [paymentFilter, setPaymentFilter] = useState('all')
  const filtered = useMemo(() => bookings.filter((item) => item.phone.includes(query) && (paymentFilter === 'all' || item.paymentType === paymentFilter)), [bookings, query, paymentFilter])
  const tableHelper = useTable({ features, data: filtered, columns, onSortingChange: setSorting, state: { sorting } })
  const rows = tableHelper.getRowModel().rows
  const pages = Math.max(1, Math.ceil(rows.length / 5))

  return <div className="p-6">
    <div className="booking-heading"><h1 className="text-2xl font-bold">TanStack + Shadcn</h1><Button onClick={() => setFormBooking(null)}><Plus size={16} /> Добавить запись</Button></div>
    <div className="mb-4 flex gap-2">
      <input className="rounded border px-3 py-2" placeholder="Поиск по телефону" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1) }} />
      <select aria-label="Фильтр по оплате" className="rounded border px-3 py-2" value={paymentFilter} onChange={(event) => { setPaymentFilter(event.target.value); setPage(1) }}><option value="all">Все способы оплаты</option><option value="cash">Наличные</option><option value="card">Карта</option></select>
      <Button variant="outline" onClick={() => setSorting([{ id: 'phone', desc: sorting[0]?.id === 'phone' && !sorting[0].desc }])}>По телефону</Button>
      <Button variant="outline" onClick={() => setSorting([{ id: 'bookingDate', desc: sorting[0]?.id === 'bookingDate' && !sorting[0].desc }])}>По дате записи</Button>
    </div>
    <table.Table>
      <table.TableHeader><table.TableRow>
        <table.TableHead>Телефон</table.TableHead><table.TableHead>Дата рождения</table.TableHead><table.TableHead>Дата записи</table.TableHead><table.TableHead>Время</table.TableHead><table.TableHead>Оплата</table.TableHead><table.TableHead>Терапевт</table.TableHead><table.TableHead>Действия</table.TableHead>
      </table.TableRow></table.TableHeader>
      <table.TableBody>{rows.slice((page - 1) * 5, page * 5).map((row) => { const item = row.original; return <table.TableRow key={item.id}>
        <table.TableCell>{item.phone}</table.TableCell>
        <table.TableCell>{item.birthDate.split('-').reverse().join('.')}</table.TableCell>
        <table.TableCell>{item.bookingDate.split('-').reverse().join('.')}</table.TableCell>
        <table.TableCell>{item.bookingTime}</table.TableCell>
        <table.TableCell>{item.paymentType === 'card' ? 'Карта' : 'Наличные'}</table.TableCell><table.TableCell>{item.therapist || '—'}</table.TableCell>
        <table.TableCell><div className="booking-row-actions"><Button variant="ghost" size="icon" title="Изменить" aria-label="Изменить" onClick={() => setFormBooking(item)}><Pencil size={16} /></Button><Button variant="ghost" size="icon" title="Удалить" aria-label="Удалить" onClick={() => setDeleting(item)}><Trash2 size={16} /></Button></div></table.TableCell>
      </table.TableRow> })}</table.TableBody>
    </table.Table>
    <div className="mt-4 flex gap-2 items-center">
      <Button variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>Назад</Button>
      <span>Страница {page} из {pages}</span>
      <Button variant="outline" disabled={page === pages} onClick={() => setPage(page + 1)}>Далее</Button>
    </div>
    <Toast.Portal><Toast.Viewport className="booking-toast-viewport">{toast.toasts.map((item) => <Toast.Root key={item.id} toast={item} className="booking-toast"><Toast.Title /></Toast.Root>)}</Toast.Viewport></Toast.Portal>
    {formBooking !== undefined && <BookingForm key={formBooking?.id ?? 'new'} booking={formBooking} onClose={() => setFormBooking(undefined)} onSaved={(text) => { toast.add({ title: text }); setFormBooking(undefined) }} />}
    <AlertDialog.Root open={!!deleting} onOpenChange={(open) => { if (!open) setDeleting(null) }}><AlertDialog.Portal><AlertDialog.Backdrop className="booking-overlay" /><AlertDialog.Popup className="booking-dialog booking-popup"><AlertDialog.Title>Удалить запись?</AlertDialog.Title><AlertDialog.Description>{deleting?.phone}</AlertDialog.Description><div className="booking-actions"><AlertDialog.Close render={<Button variant="outline" />}>Отмена</AlertDialog.Close><Button variant="destructive" onClick={() => { if (deleting) { removeBooking(deleting.id); setDeleting(null); toast.add({ title: 'Запись удалена' }); setPage(1) } }}>Удалить</Button></div></AlertDialog.Popup></AlertDialog.Portal></AlertDialog.Root>
  </div>
}
