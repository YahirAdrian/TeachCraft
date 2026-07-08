import { describe, expect, it } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Asset } from '../../src/components/ui/Asset'

describe('Asset', () => {
  it('renders the image when src is provided', () => {
    render(<Asset src="/logo.svg" alt="TeachCraft logo" />)
    const img = screen.getByAltText('TeachCraft logo')
    expect(img).toBeInTheDocument()
    expect(img.tagName).toBe('IMG')
  })

  it('renders a placeholder when src is missing', () => {
    render(<Asset src={null} alt="Missing icon" />)
    expect(screen.getByTestId('asset-placeholder')).toBeInTheDocument()
    expect(screen.getByLabelText('Missing icon')).toBeInTheDocument()
  })

  it('renders a placeholder when src is an empty string', () => {
    render(<Asset src="" alt="Empty src" />)
    expect(screen.getByTestId('asset-placeholder')).toBeInTheDocument()
  })

  it('renders a placeholder when the image fails to load', () => {
    render(<Asset src="/does-not-exist.svg" alt="Broken asset" />)
    const img = screen.getByAltText('Broken asset')
    fireEvent.error(img)
    expect(screen.getByTestId('asset-placeholder')).toBeInTheDocument()
  })

  it('uses the fallback label when provided', () => {
    render(<Asset src={null} alt="alt text" fallbackLabel="icon-search" />)
    expect(screen.getByText('icon-search')).toBeInTheDocument()
  })
})
