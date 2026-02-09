import { Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { AppFooter } from '../components/shop/AppFooter'
import { AppNavbar } from '../components/shop/AppNavbar'
import { useStore, StoreProvider } from '../components/shop/store'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <StoreProvider>
      <RootShell />
    </StoreProvider>
  )
}

function RootShell() {
  const { theme } = useStore()

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors dark:bg-black dark:text-zinc-100">
        <AppNavbar />
        <Outlet />
        <AppFooter />
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
      </div>
    </div>
  )
}
