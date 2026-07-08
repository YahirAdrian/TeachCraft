import { describe, expect, it } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Asset } from '../../src/components/ui/Asset'

describe('Asset missing file fallback', () => {
  it('renders a placeholder when an image fails to load, without crashing', () => {
    render(<Asset src="/this-file-does-not-exist.svg" alt="missing" />)
    const img = screen.getByAltText('missing')
    fireEvent.error(img)
    expect(screen.getByTestId('asset-placeholder')).toBeInTheDocument()
  })
})
