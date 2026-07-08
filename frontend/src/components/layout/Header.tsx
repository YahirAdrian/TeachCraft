import { Asset } from '../ui/Asset'
import type { ImportedAsset } from '../ui/Asset'
import { Link } from 'react-router-dom'
import { useState } from 'react'

export interface HeaderNavItem {
  id: string
  label: string
  href: string
}

export interface HeaderProps {
  logo?: ImportedAsset
  navigationItems?: HeaderNavItem[]
  onLogin?: () => void
  onSignIn?: () => void
  onMenuToggle?: () => void
}

/**
 * Top header for logged-out users. See
 * `specs/003-ui-redesign/contracts/design-system.md#header` and
 * `assets/mockup/Home (guest).png` for the visual reference.
 */
export function Header({
  logo = '/logo/logo-color.svg',
  navigationItems = [
    { id: 'worksheets', label: 'Worksheets', href: '/worksheets' },
    { id: 'contribute', label: 'Contribute', href: '/contribute' },
    { id: 'about', label: 'About', href: '/about' },
  ],
  onLogin,
  onSignIn,
  onMenuToggle,
}: HeaderProps) {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200" data-testid="header">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Asset src={logo} alt="TeachCraft" className="h-8 w-8" fallbackLabel="TeachCraft" width={32} height={32} />
          <span className="text-xl font-bold">
            <span className="text-sherwood-green-800">Teach</span>
            <span className="text-sherwood-green-500">Craft</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navigationItems.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              className="text-sm font-medium text-gray-700 hover:text-sherwood-green-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={onLogin}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-sherwood-green-700"
          >
            Login
          </button>
          <button
            type="button"
            onClick={onSignIn}
            className="px-4 py-2 text-sm font-medium text-white bg-sherwood-green-600 rounded-md hover:bg-sherwood-green-700"
          >
            Sign in
          </button>
        </div>
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden p-2 text-gray-700"
          onClick={() => {
            setOpen(!open)
            onMenuToggle?.()
          }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3 flex flex-col gap-3">
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className="text-sm font-medium text-gray-700"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={onLogin}
                className="flex-1 px-3 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-md"
              >
                Login
              </button>
              <button
                type="button"
                onClick={onSignIn}
                className="flex-1 px-3 py-2 text-sm font-medium text-white bg-sherwood-green-600 rounded-md"
              >
                Sign in
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
