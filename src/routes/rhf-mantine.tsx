import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Button, Group, MantineProvider, Modal, Paper, Stack, Text, Title } from '@mantine/core'
import { Notifications, notifications } from '@mantine/notifications'
import { useDisclosure } from '@mantine/hooks'
import HookForm, { type MantineBooking } from '#/forms/hook-form'
import MantineTable, { type MantineRow } from '#/tables/mantine-table'
import '@mantine/core/styles.css'; import '@mantine/dates/styles.css'; import '@mantine/notifications/styles.css'
export const Route=createFileRoute('/rhf-mantine')({component:Page})
const initial:MantineRow[]=[{id:1,phone:'+79990001111',birthDate:'2000-12-05',bookingDate:'2026-11-14',bookingTime:'12:15',paymentType:'cash'}]
function Page(){const[opened,{open,close}]=useDisclosure(false);const[rows,setRows]=useState(initial);const[editing,setEditing]=useState<MantineRow>();const save=(v:MantineBooking)=>{setRows(c=>editing?c.map(r=>r.id===editing.id?{...v,id:r.id}:r):[...c,{...v,id:Date.now()}]);close();notifications.show({title:'Готово',message:editing?'Запись изменена':'Запись добавлена',color:'green'})};const edit=(row:MantineRow)=>{setEditing(row);open()};const remove=(id:number)=>{setRows(c=>c.filter(r=>r.id!==id));notifications.show({title:'Готово',message:'Запись удалена',color:'green'})};return <MantineProvider theme={{primaryColor:'blue',defaultRadius:'sm'}}><Notifications/><main style={{minHeight:'100vh',background:'#f5f7fa',padding:'28px 32px'}}><div style={{maxWidth:1120,margin:'0 auto'}}><Group justify="space-between" mb="lg"><Stack gap={2}><Title order={3}>Записи клиентов</Title><Text c="dimmed" size="sm">React Hook Form + Mantine</Text></Stack><Button onClick={()=>{setEditing(undefined);open()}}>Добавить запись</Button></Group><Paper p="md" withBorder><MantineTable rows={rows} onEdit={edit} onDelete={remove}/></Paper><Modal title={editing?'Редактирование записи':'Новая запись'} opened={opened} onClose={close}><HookForm initialValues={editing} onSubmit={save} onCancel={close}/></Modal></div></main></MantineProvider>}
