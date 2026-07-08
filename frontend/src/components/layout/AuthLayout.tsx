import { Link } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import { Asset } from '../ui/Asset'
import type { ImportedAsset } from '../ui/Asset'
import { TrustBadge } from '../ui/TrustBadge'
import { Footer } from './Footer'

export interface AuthLayoutProps {
  marketing?: {
    headline: string
    highlightedText?: string
    subline: string
    hero: ImportedAsset
    trustBadgeMessage?: string
  }
}

/**
 * Split-screen layout for the login and register pages. See
 * `specs/003-ui-redesign/contracts/layouts.md#authlayout` and
 * `assets/mockup/login.png`.
 */
export function AuthLayout({
  marketing = {
    headline: 'Create personalized English worksheets with AI',
    highlightedText: 'with AI',
    subline: 'Find templates, customize activities with AI, and download print-ready materials.',
    hero: '/backgrounds/login-bg.png',
  },
}: AuthLayoutProps) {
  const splitHeadline = marketing.highlightedText && marketing.headline.endsWith(marketing.highlightedText)
    ? [
        marketing.headline.slice(0, marketing.headline.length - marketing.highlightedText.length),
        marketing.highlightedText,
      ] as const
    : [marketing.headline, ''] as const

  return (
    <div className="min-h-screen flex flex-col bg-white" data-testid="auth-layout">
      <div className="flex-1 flex flex-col lg:flex-row">
        <aside className="hidden md:flex lg:flex-1 bg-sherwood-green-50 p-8 lg:p-12 flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <Link to="/" className="inline-flex items-center gap-2 mb-8">
              <Asset
                src="/logo/logo-color.svg"
                alt="TeachCraft"
                className="h-8 w-8"
                fallbackLabel="TeachCraft"
                width={32}
                height={32}
              />
              <span className="text-xl font-bold">
                <span className="text-sherwood-green-800">Teach</span>
                <span className="text-sherwood-green-500">Craft</span>
              </span>
            </Link>
            <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight max-w-xl">
              {splitHeadline[0]}
              {splitHeadline[1] && (
                <>
                  {' '}
                  <span className="text-sherwood-green-600">{splitHeadline[1]}</span>
                </>
              )}
            </h1>
            <p className="mt-4 text-base lg:text-lg text-sherwood-green-800 max-w-md">
              {marketing.subline}
            </p>
          </div>
          <div className="relative z-10 my-8 max-w-md">
            <Asset
              src={marketing.hero}
              alt="Worksheet preview"
              className="w-full h-auto rounded-xl shadow-lg"
              fallbackLabel="worksheet preview"
            />
          </div>
          <div className="relative z-10">
            <TrustBadge message={marketing.trustBadgeMessage} />
          </div>
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <Asset
              src="/backgrounds/login-bg.png"
              alt=""
              className="w-full h-full object-cover"
              fallbackLabel="auth background"
            />
          </div>
        </aside>
        <main className="flex-1 flex flex-col">
          <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
            <div className="w-full max-w-md bg-white border border-gray-200 shadow-lg rounded-2xl p-8">
              <Outlet />
            </div>
          </div>
          <Footer className="border-t border-gray-100" />
        </main>
      </div>
    </div>
  )
}
