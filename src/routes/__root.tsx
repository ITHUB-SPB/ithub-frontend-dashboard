import { HeadContent, Scripts, createRootRoute, useRouterState } from '@tanstack/react-router'
import appCss from '../styles/global.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [{ charSet: 'utf-8' }, { name: 'viewport', content: 'width=device-width, initial-scale=1' }, { title: 'Таблицы записей' }],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  return <html lang="ru"><head><HeadContent /></head><body>
    <header className="app-header"><div className="app-header__inner">
      <a href="/rhf-mantine" className="app-title">Записи клиентов</a>
      <nav className="table-switcher" aria-label="Переключение таблицы">
        <a href="/rhf-mantine" className="table-switcher__link" aria-current={pathname === '/rhf-mantine' ? 'page' : undefined}>Mantine + React Hook Form</a>
        <a href="/ant-design" className="table-switcher__link" aria-current={pathname === '/ant-design' ? 'page' : undefined}>Ant Design</a>
        <a href="/tanstack-shadcn" className="table-switcher__link" aria-current={pathname === '/tanstack-shadcn' ? 'page' : undefined}>TanStack + Shadcn</a>
      </nav>
    </div></header>
    <main>{children}</main><Scripts />
  </body></html>
}
