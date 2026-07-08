import { Asset } from '../ui/Asset'
import type { ImportedAsset } from '../ui/Asset'
import { Link } from 'react-router-dom'

export type UserRole = 'teacher' | 'admin'

export interface SidebarNavItem {
  id: string
  label: string
  icon?: React.ReactNode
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
  className?: string
}

const defaultIcon = (path: string) => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
  </svg>
)

const DEFAULT_NAV: SidebarNavItem[] = [
  { id: 'home', label: 'Home', route: '/dashboard', icon: defaultIcon('M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6') },
  { id: 'explore', label: 'Explore', route: '/explore', icon: defaultIcon('M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z') },
  { id: 'saved', label: 'Saved', route: '/saved', icon: defaultIcon('M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z') },
  { id: 'creations', label: 'Creations', route: '/creations', icon: defaultIcon('M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z') },
  { id: 'courses', label: 'My courses', route: '/courses', icon: defaultIcon('M12 14l9-5-9-5-9 5 9 5zM12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z') },
]

/**
 * Left sidebar for authenticated users. See
 * `specs/003-ui-redesign/contracts/design-system.md#sidebar` and
 * `assets/mockup/home (logged in).png`.
 */
export function Sidebar({
  logo = '/logo/logo-color.svg',
  navigationItems = DEFAULT_NAV,
  user,
  activeRoute,
  onNavigate,
  onClose,
  className = '',
}: SidebarProps) {
  return (
    <aside
      className={`bg-sherwood-green-900 text-white w-64 flex flex-col h-full ${className}`}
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
              {item.icon}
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
        <button
          type="button"
          aria-label="More options"
          className="p-1 text-sherwood-green-200 hover:text-white"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>
      </div>
    </aside>
  )
}
