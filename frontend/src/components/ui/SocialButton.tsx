import { Button } from './Button'
import type { ButtonProps } from './Button'
import { Asset } from './Asset'
import type { ImportedAsset } from './Asset'

import googleIcon from '../../assets/icons/google.svg'

export interface SocialButtonProps extends Omit<ButtonProps, 'variant' | 'children'> {
  provider: 'google' | 'microsoft'
  icon?: ImportedAsset
  label: string
}

/**
 * Social sign-in button used on the login and register pages. Wraps the
 * primary `Button` with a provider icon and the `social` variant.
 */
export function SocialButton({ provider, icon, label, ...props }: SocialButtonProps) {
  const iconSrc = icon ?? (provider === 'google' ? googleIcon : '/icons/icon-microsoft.svg')
  return (
    <Button variant="social" {...props}>
      <div className="flex items-center gap-2">
        <Asset
          src={iconSrc}
          alt={`${provider} icon`}
          className="w-5 h-5"
          fallbackLabel={provider}
          width={20}
          height={20}
        />
        <span>{label}</span>
      </div>
    </Button>
  )
}
