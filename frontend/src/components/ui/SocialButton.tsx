import { Button } from './Button'
import type { ButtonProps } from './Button'
import { Asset } from './Asset'
import type { ImportedAsset } from './Asset'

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
  const iconSrc = icon ?? (provider === 'google' ? '/icons/icon-google.svg' : '/icons/icon-microsoft.svg')
  return (
    <Button variant="social" {...props}>
      <Asset
        src={iconSrc}
        alt={`${provider} icon`}
        className="w-5 h-5"
        fallbackLabel={provider}
        width={20}
        height={20}
      />
      {label}
    </Button>
  )
}
