import { createFileRoute } from '@tanstack/react-router'
import { MantineProvider, Modal, Button, Group, Stack, Title } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import { useDisclosure } from '@mantine/hooks'
import { DatesProvider } from '@mantine/dates'
import 'dayjs/locale/ru'
import '@mantine/core/styles.css'; import '@mantine/dates/styles.css'; import '@mantine/notifications/styles.css'
import HookForm from '#/forms/hook-form'; import MantineTable from '#/tables/mantine-table'
export const Route = createFileRoute('/rhf-mantine')({ component: Home })
function Home() { const [opened,{open,close}] = useDisclosure(false); return <MantineProvider theme={{ primaryColor: 'violet', defaultRadius: 'sm' }}><DatesProvider settings={{ locale: 'ru' }}><Notifications /><Stack p="xl"><Group justify="space-between"><Title order={1}>Таблица Mantine</Title><Button onClick={open}>Добавить запись</Button></Group><MantineTable /><Modal opened={opened} onClose={close} title="Новая запись"><HookForm onSaved={close} /></Modal></Stack></DatesProvider></MantineProvider> }
