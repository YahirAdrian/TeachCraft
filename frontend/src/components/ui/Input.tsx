import type { InputHTMLAttributes, ReactNode } from 'react'

export type InputType = 'text' | 'email' | 'password' | 'search'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  type?: InputType
  error?: string
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
}

const baseInputStyles =
  'w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sherwood-green-500 disabled:opacity-50 disabled:cursor-not-allowed'

/**
 * Unified input used across the redesign. See
 * `specs/003-ui-redesign/contracts/design-system.md#input` for the full
 * contract: types (text, email, password, search), states (default, focus,
 * error, disabled), and accessibility expectations (label, `aria-describedby`).
 */
export function Input({
  label,
  type = 'text',
  error,
  leadingIcon,
  trailingIcon,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-')
  const errorId = error ? `${inputId}-error` : undefined

  return (
    <div className="mb-4">
      <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="relative">
        {leadingIcon && (
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            {leadingIcon}
          </span>
        )}
        <input
          id={inputId}
          type={type}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={`${baseInputStyles} ${leadingIcon ? 'pl-10' : ''} ${
            trailingIcon ? 'pr-10' : ''
          } ${error ? 'border-neon-carrot-500' : 'border-gray-300'} ${className}`}
          {...props}
        />
        {trailingIcon && (
          <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
            {trailingIcon}
          </span>
        )}
      </div>
      {error && (
        <p id={errorId} className="mt-1 text-sm text-neon-carrot-600">
          {error}
        </p>
      )}
    </div>
  )
}
