import type { ReactNode } from 'react'
import { Asset } from './Asset'
import type { ImportedAsset } from './Asset'

export type CardVariant = 'template' | 'feature' | 'auth'

export interface Tag {
  label: string
  tone: 'category' | 'level' | 'audience'
}

export interface CardAction {
  id: string
  label: string
  onClick: () => void
}

export interface CardProps {
  variant?: CardVariant
  thumbnail?: ImportedAsset
  thumbnailAlt?: string
  title: string
  description?: string
  tags?: Tag[]
  meta?: {
    uses?: number
    timeMinutes?: number
    bookmarked?: boolean
  }
  actions?: CardAction[]
  bookmarked?: boolean
  children?: ReactNode
  className?: string
}

const variantStyles: Record<CardVariant, string> = {
  template: 'bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow',
  feature: 'bg-white border border-gray-200 shadow-md',
  auth: 'bg-white border border-gray-200 shadow-lg',
}

const tagStyles: Record<Tag['tone'], string> = {
  category: 'bg-sherwood-green-100 text-sherwood-green-800',
  level: 'bg-secondary-100 text-secondary-800',
  audience: 'bg-gray-100 text-gray-700',
}

/**
 * Unified card used across the redesign for templates, hero blocks, and the
 * auth form. See `specs/003-ui-redesign/contracts/design-system.md#card`.
 */
export function Card({
  variant = 'template',
  thumbnail,
  thumbnailAlt,
  title,
  description,
  tags,
  meta,
  actions,
  bookmarked,
  children,
  className = '',
}: CardProps) {
  if (variant === 'auth') {
    return (
      <div
        className={`${variantStyles.auth} rounded-2xl p-8 ${className}`}
        data-testid="card-auth"
      >
        {children}
      </div>
    )
  }

  return (
    <article
      className={`${variantStyles[variant]} rounded-2xl overflow-hidden flex flex-col ${className}`}
      data-testid="card-template"
    >
      {variant === 'template' && thumbnail && (
        <div className="relative aspect-[4/3] bg-sherwood-green-50">
          <Asset
            src={thumbnail}
            alt={thumbnailAlt ?? title}
            className="w-full h-full object-cover"
            fallbackLabel={thumbnailAlt ?? title}
          />
          {bookmarked !== undefined && (
            <button
              type="button"
              aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
              aria-pressed={bookmarked}
              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-sherwood-green-700"
            >
              <span aria-hidden="true">{bookmarked ? '★' : '☆'}</span>
            </button>
          )}
        </div>
      )}
      <div className="flex-1 p-4 flex flex-col gap-2">
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag.label}
                className={`${tagStyles[tag.tone]} text-xs font-medium px-2 py-0.5 rounded-full`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        )}
        <h3 className="text-base font-semibold text-gray-900 line-clamp-2">{title}</h3>
        {description && (
          <p className="text-sm text-gray-600 line-clamp-3 flex-1">{description}</p>
        )}
        {meta && (meta.uses !== undefined || meta.timeMinutes !== undefined) && (
          <div className="flex items-center gap-3 text-xs text-gray-500">
            {meta.uses !== undefined && <span>👥 {meta.uses} uses</span>}
            {meta.timeMinutes !== undefined && <span>⏱ {meta.timeMinutes} min</span>}
          </div>
        )}
        {actions && actions.length > 0 && (
          <div className="flex gap-2 pt-2 mt-auto">
            {actions.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={action.onClick}
                className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  action.id === 'customize'
                    ? 'bg-sherwood-green-600 text-white hover:bg-sherwood-green-700'
                    : 'bg-white text-sherwood-green-700 border border-sherwood-green-600 hover:bg-sherwood-green-50'
                }`}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
        {children}
      </div>
    </article>
  )
}
