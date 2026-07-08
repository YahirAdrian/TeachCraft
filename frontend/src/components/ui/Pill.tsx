import type { ReactNode } from 'react'

export type PillVariant = 'category' | 'tag'

export interface PillProps {
  variant?: PillVariant
  label: string
  icon?: ReactNode
  active?: boolean
  onClick?: () => void
  className?: string
}

const baseStyles =
  'inline-flex items-center gap-1.5 rounded-full font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sherwood-green-500'

const sizeStyles = 'px-3 py-1.5 text-sm'

const variantStyles = (active: boolean): string =>
  active
    ? 'bg-sherwood-green-600 text-white'
    : 'bg-white text-gray-700 border border-gray-300 hover:border-sherwood-green-600 hover:text-sherwood-green-700'

const tagStyles = 'bg-gray-100 text-gray-700 border border-transparent'

/**
 * Unified pill used for category filters and tag chips. See
 * `specs/003-ui-redesign/contracts/design-system.md#pill`.
 */
export function Pill({
  variant = 'category',
  label,
  icon,
  active = false,
  onClick,
  className = '',
}: PillProps) {
  const isButton = !!onClick
  const styles = `${baseStyles} ${sizeStyles} ${
    variant === 'tag' ? tagStyles : variantStyles(active)
  } ${className}`

  if (isButton) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={styles}
        data-testid="pill"
      >
        {icon}
        {label}
      </button>
    )
  }

  return (
    <span className={styles} data-testid="pill">
      {icon}
      {label}
    </span>
  )
}
