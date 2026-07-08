import { useState } from 'react'

export type ImportedAsset = string

interface AssetProps {
  src: ImportedAsset | undefined | null
  alt: string
  className?: string
  fallbackLabel?: string
  width?: number | string
  height?: number | string
  loading?: 'eager' | 'lazy'
}

/**
 * Renders an imported asset (image URL or path). If the asset is missing
 * (e.g., the file has not been added to `assets/` yet), the helper renders
 * a placeholder of the same dimensions instead of failing the build.
 *
 * See `specs/003-ui-redesign/contracts/assets.md` for the missing-asset
 * policy and `design-system.md` for the `ImportedAsset` type alias.
 */
export function Asset({
  src,
  alt,
  className = '',
  fallbackLabel,
  width,
  height,
  loading = 'lazy',
}: AssetProps) {
  const [errored, setErrored] = useState(false)
  const resolvedSrc = src ?? ''
  const showPlaceholder = !resolvedSrc || errored

  if (showPlaceholder) {
    const label = fallbackLabel ?? alt ?? 'asset'
    return (
      <div
        role="img"
        aria-label={alt}
        data-testid="asset-placeholder"
        data-asset={label}
        className={`flex items-center justify-center bg-sherwood-green-50 text-sherwood-green-700 text-xs font-medium ${className}`}
        style={{ width, height }}
      >
        {label}
      </div>
    )
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      className={className}
      style={{ width, height }}
      loading={loading}
      onError={() => setErrored(true)}
    />
  )
}
