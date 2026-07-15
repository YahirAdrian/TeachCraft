import { useState, useRef, useEffect } from 'react'
import { Asset } from '../ui/Asset'
import type { ImportedAsset } from '../ui/Asset'
import { Link } from 'react-router-dom'

import teachCraftLogo from '../../assets/logo/logo-dark.svg'

import homeIcon from '../../assets/icons/home.svg'
import exploreIcon from '../../assets/icons/explore.svg'
import savedIcon from '../../assets/icons/saved.svg'
import creationsIcon from '../../assets/icons/creations.svg'
import coursesIcon from '../../assets/icons/courses.svg'

export type UserRole = 'teacher' | 'admin'

export interface SidebarNavItem {
  id: string
  label: string
  icon?: ImportedAsset
  route: string
}

export interface SidebarUser {
  name: string
  role: UserRole
  avatar?: ImportedAsset
}

export interface SidebarProps {
  logo?: ImportedAsset
  navigationItems?: SidebarNavItem[]
  user: SidebarUser
  activeRoute: string
  onNavigate?: (route: string) => void
  onClose?: () => void
  onLogout?: () => void
  className?: string
}

const DEFAULT_NAV: SidebarNavItem[] = [
  { id: 'home', label: 'Home', route: '/dashboard', icon: homeIcon },
  { id: 'explore', label: 'Explore', route: '/explore', icon: exploreIcon },
  { id: 'saved', label: 'Saved', route: '/saved', icon: savedIcon },
  { id: 'creations', label: 'Creations', route: '/creations', icon: creationsIcon },
  { id: 'courses', label: 'My courses', route: '/courses', icon: coursesIcon },
]

/**
 * Left sidebar for authenticated users. See
 * `specs/003-ui-redesign/contracts/design-system.md#sidebar` and
 * `assets/mockup/home (logged in).png`.
 */
export function Sidebar({
  logo = teachCraftLogo,
  navigationItems = DEFAULT_NAV,
  user,
  activeRoute,
  onNavigate,
  onClose,
  onLogout,
  className = '',
}: SidebarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])
  return (
    <aside
      className={`bg-sherwood-green-900 text-white w-64 flex flex-col h-full fixed ${className}`}
      data-testid="sidebar"
    >
      <div className="p-4 flex items-center gap-2 border-b border-sherwood-green-800">
        <Asset
          src={logo}
          alt="TeachCraft"
          className="h-8 w-8"
          fallbackLabel="TeachCraft"
          width={32}
          height={32}
        />
        <span className="text-lg font-bold">
          <span className="text-white">Teach</span>
          <span className="text-sherwood-green-300">Craft</span>
        </span>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="ml-auto p-1 text-white/80 hover:text-white"
          >
            ✕
          </button>
        )}
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {navigationItems.map((item) => {
          const isActive = item.route === activeRoute

          return (
            <Link
              key={item.id}
              to={item.route}
              onClick={() => onNavigate?.(item.route)}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-sherwood-green-700 text-white'
                  : 'text-sherwood-green-100 hover:bg-sherwood-green-800 hover:text-white'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.icon ? (
                <img
                  src={item.icon}
                  alt={`${item.label} icon`}
                  className="w-5 h-5 shrink-0"
                />
              ) : null}
              {item.label}
            </Link>
          )
        })}
      </nav>
      <div className="p-4 border-t border-sherwood-green-800 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-sherwood-green-700 flex items-center justify-center text-sm font-medium">
          {user.avatar ? (
            <Asset
              src={user.avatar}
              alt={user.name}
              className="w-9 h-9 rounded-full object-cover"
              fallbackLabel={user.name.charAt(0)}
            />
          ) : (
            <span>{user.name.charAt(0).toUpperCase()}</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white truncate">{user.name}</p>
          <p className="text-xs text-sherwood-green-200 capitalize">{user.role}</p>
        </div>
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            aria-label="More options"
            aria-expanded={menuOpen}
            aria-haspopup="true"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="p-1 text-sherwood-green-200 hover:text-white"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>
          {menuOpen && (
            <div className="absolute right-0 bottom-full mb-1 w-40 bg-white rounded-md shadow-lg py-1 z-50">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  onLogout?.()
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h5a2 2 0 012 2v1" />
                </svg>
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
