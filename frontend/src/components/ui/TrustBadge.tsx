import { Asset } from './Asset'
import type { ImportedAsset } from './Asset'


import shieldIcon from '../../assets/icons/shield.svg'

export interface TrustBadgeProps {
  message?: string
  icon?: ImportedAsset
  className?: string
}

const DEFAULT_MESSAGE = 'Trusted by thousands of teachers to save time and create better lessons.'

/**
 * The "Trusted by thousands of teachers" trust badge shown on the auth
 * marketing column. See `assets/mockup/login.png` for the visual reference.
 */
export function TrustBadge({
  message = DEFAULT_MESSAGE,
  icon = shieldIcon,
  className = '',
}: TrustBadgeProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 bg-sherwood-green-50 border border-sherwood-green-200 rounded-xl px-4 py-3 ${className}`}
      data-testid="trust-badge"
    >
      <Asset
        src={icon}
        alt=""
        className="w-8 h-8 text-sherwood-green-600"
        fallbackLabel="shield"
        width={32}
        height={32}
      />
      <p className="text-sm text-sherwood-green-800 max-w-xs">{message}</p>
    </div>
  )
}
