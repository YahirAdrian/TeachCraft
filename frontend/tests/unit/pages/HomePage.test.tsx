import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { HomePage } from '../../../src/pages/HomePage'

describe('HomePage', () => {
  it('renders the hero, header, and at least four resource cards', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: /Explore resources/i })).toBeInTheDocument()
    expect(screen.getByTestId('hero')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Generate with AI/i })).toBeInTheDocument()
    expect(screen.getAllByTestId('card-template').length).toBeGreaterThanOrEqual(4)
  })
})
