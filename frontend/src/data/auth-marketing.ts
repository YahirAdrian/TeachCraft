import type { ImportedAsset } from '../components/ui/Asset'

export interface AuthMarketing {
  headline: string
  highlightedText: string
  subline: string
  hero: ImportedAsset
  trustBadgeMessage: string
}

/**
 * Marketing copy and assets shown on the left column of the `AuthLayout`
 * for the login and register pages. The data is intentionally extracted
 * so the layout stays a thin shell and the content can evolve without
 * touching the layout component.
 */
export const authMarketing: AuthMarketing = {
  headline: 'Create personalized English worksheets with AI',
  highlightedText: 'with AI',
  subline: 'Find templates, customize activities with AI, and download print-ready materials.',
  hero: '/backgrounds/login-bg.png',
  trustBadgeMessage: 'Trusted by thousands of teachers to save time and create better lessons.',
}
