import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { TrustBadge } from '../../../src/components/ui/TrustBadge'

describe('TrustBadge', () => {
  it('renders the default message', () => {
    render(<TrustBadge />)
    expect(screen.getByText(/Trusted by thousands of teachers/i)).toBeInTheDocument()
  })

  it('renders a custom message', () => {
    render(<TrustBadge message="Custom trust message" />)
    expect(screen.getByText('Custom trust message')).toBeInTheDocument()
  })
})
