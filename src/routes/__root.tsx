import { HeadContent, Scripts, createRootRoute, Link } from '@tanstack/react-router'
import { HeartPulse } from 'lucide-react'
import 'dayjs/locale/ru'
import dayjs from 'dayjs'
import mantineCss from '@mantine/core/styles.css?url'
import notificationsCss from '@mantine/notifications/styles.css?url'
import appCss from '../styles/global.css?url'

dayjs.locale('ru')

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Клиника — записи на приём',
      },
    ],
    links: [
      { rel: 'stylesheet', href: mantineCss },
      { rel: 'stylesheet', href: notificationsCss },
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <HeadContent />
      </head>
      <body>
        <header className="app-header">
          <div className="app-brand"><span className="brand-icon"><HeartPulse size={23} /></span><div><strong>Клиника</strong><span>Управление записями</span></div></div>
        </header>
        <div className="app-content">
          <nav className="stack-tabs" aria-label="Выбор реализации">
            <Link to="/rhf-mantine" activeProps={{ className: 'active-tab' }}>React Hook Form + Mantine</Link>
            <Link to="/ant-design" activeProps={{ className: 'active-tab' }}>Ant Design</Link>
          </nav>
          <main>{children}</main>
        </div>
        <Scripts />
      </body>
    </html>
  )
}
