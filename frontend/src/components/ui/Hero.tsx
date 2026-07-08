import { Asset } from './Asset'
import type { ImportedAsset } from './Asset'
import { Input } from './Input'
import { Button } from './Button'

export type HeroVariant = 'guest' | 'dashboard'

export interface HeroProps {
  variant?: HeroVariant
  background?: ImportedAsset
  headline?: string
  highlightedText?: string
  subline?: string
  primaryAction: {
    label: string
    onClick: () => void
    icon?: ImportedAsset
  }
  searchPlaceholder?: string
  onSearch?: (query: string) => void
  className?: string
}

const DEFAULT_HEADLINE = 'Create personalized English worksheets in seconds'
const DEFAULT_SUBLINE =
  'Find templates, customize activities with AI, and download print-ready materials.'

/**
 * Hero block used on the homepage (variant `guest`) and the dashboard
 * (variant `dashboard`). See
 * `specs/003-ui-redesign/contracts/design-system.md#hero`.
 */
export function Hero({
  variant = 'guest',
  background = '/backgrounds/banner-bg.png',
  headline = DEFAULT_HEADLINE,
  highlightedText = 'in seconds',
  subline = DEFAULT_SUBLINE,
  primaryAction,
  searchPlaceholder = 'Search worksheets...',
  onSearch,
  className = '',
}: HeroProps) {
  const splitHeadline = highlightedText && headline.endsWith(highlightedText)
    ? [headline.slice(0, headline.length - highlightedText.length), highlightedText] as const
    : [headline, ''] as const

  const buttonLabel = variant === 'dashboard' ? 'Create with AI' : 'Generate with AI'

  return (
    <section
      className={`relative overflow-hidden rounded-2xl bg-sherwood-green-50 ${className}`}
      data-testid="hero"
    >
      <div className="absolute inset-0 opacity-50">
        <Asset
          src={background}
          alt=""
          className="w-full h-full object-cover"
          fallbackLabel="hero"
        />
      </div>
      <div className="relative px-6 py-16 md:px-12 md:py-20 text-center">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
          {splitHeadline[0]}
          {splitHeadline[1] && (
            <>
              {' '}
              <span className="text-sherwood-green-600">{splitHeadline[1]}</span>
            </>
          )}
        </h1>
        <p className="mt-4 text-base md:text-lg text-sherwood-green-800 max-w-2xl mx-auto">
          {subline}
        </p>
        <div className="mt-8 flex flex-col md:flex-row items-stretch md:items-center gap-3 max-w-3xl mx-auto">
          <div className="flex-1">
            <Input
              type="search"
              label="Search worksheets"
              placeholder={searchPlaceholder}
              onChange={(e) => onSearch?.(e.target.value)}
              className="mb-0"
              trailingIcon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
                  />
                </svg>
              }
            />
          </div>
          <Button
            size="lg"
            onClick={primaryAction.onClick}
            className="md:self-start md:mt-7"
            leadingIcon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                />
              </svg>
            }
          >
            {buttonLabel}
          </Button>
        </div>
      </div>
    </section>
  )
}
