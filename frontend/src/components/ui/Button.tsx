import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'social'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
}

const baseStyles =
  'inline-flex items-center justify-center gap-2 font-medium rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-3 text-base',
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-sherwood-green-600 text-white hover:bg-sherwood-green-700 focus-visible:ring-sherwood-green-500',
  secondary:
    'bg-white text-sherwood-green-700 border border-sherwood-green-600 hover:bg-sherwood-green-50 focus-visible:ring-sherwood-green-500',
  ghost:
    'bg-transparent text-sherwood-green-700 hover:bg-sherwood-green-50 focus-visible:ring-sherwood-green-500',
  social:
    'bg-white text-gray-800 border border-gray-300 hover:bg-gray-50 focus-visible:ring-sherwood-green-500 w-full',
}

/**
 * Unified button used across the redesign. See
 * `specs/003-ui-redesign/contracts/design-system.md#button` for the full
 * contract: variants (primary, secondary, ghost, social), sizes (sm, md, lg),
 * and accessibility expectations (focus ring, `aria-disabled` when disabled).
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  leadingIcon,
  trailingIcon,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading
  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      aria-disabled={isDisabled || undefined}
      disabled={isDisabled}
      {...props}
    >
      {leadingIcon}
      <span>{children}</span>
      {trailingIcon}
    </button>
  )
}
