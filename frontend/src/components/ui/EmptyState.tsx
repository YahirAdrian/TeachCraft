export interface EmptyStateProps {
  title: string
  message?: string
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

/**
 * Reusable empty state shown when a list has no items to display.
 * Used by the template library when no cards match the active filter.
 */
export function EmptyState({ title, message, action, className = '' }: EmptyStateProps) {
  return (
    <div
      className={`text-center py-12 px-6 border border-dashed border-gray-300 rounded-2xl ${className}`}
      data-testid="empty-state"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      {message && <p className="text-sm text-gray-600 mb-4 max-w-md mx-auto">{message}</p>}
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="px-4 py-2 text-sm font-medium text-sherwood-green-700 border border-sherwood-green-600 rounded-md hover:bg-sherwood-green-50"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
