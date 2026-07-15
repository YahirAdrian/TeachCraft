import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import type { SidebarUser } from './Sidebar'
import { useAuth } from '../../hooks/useAuth'

/**
 * Layout for authenticated routes. Renders the `Sidebar` on desktop and a
 * slide-in menu on mobile. See
 * `specs/003-ui-redesign/contracts/layouts.md#dashboardlayout` and
 * `assets/mockup/home (logged in).png`.
 */
export function DashboardLayout() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const sidebarUser: SidebarUser = {
    name: user?.name ?? 'Guest',
    role: (user?.role as 'teacher' | 'admin' | undefined) ?? 'teacher',
  }

  return (
    <div className="min-h-screen flex bg-white" data-testid="dashboard-layout">
      <div className="hidden lg:block w-64">
        <Sidebar user={sidebarUser} activeRoute={location.pathname} onLogout={logout} />
      </div>
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <button
            type="button"
            aria-label="Close menu backdrop"
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-50 h-full w-64">
            <Sidebar
              user={sidebarUser}
              activeRoute={location.pathname}
              onClose={() => setMobileOpen(false)}
              onLogout={logout}
            />
          </div>
        </div>
      )}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            aria-label="Open menu"
            className="p-2 text-gray-700"
            onClick={() => setMobileOpen(true)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span className="text-lg font-bold text-sherwood-green-800">TeachCraft</span>
          <div className="w-9" />
        </header>
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
