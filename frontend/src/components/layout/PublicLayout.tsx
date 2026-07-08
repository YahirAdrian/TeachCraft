import { Outlet } from 'react-router-dom'
import { Header } from './Header'

/**
 * Top-level layout for logged-out routes (homepage, contribute, about,
 * public worksheets). Mounts the `Header` and renders the routed page via
 * `<Outlet />`. See `specs/003-ui-redesign/contracts/layouts.md#publiclayout`.
 */
export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white" data-testid="public-layout">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
