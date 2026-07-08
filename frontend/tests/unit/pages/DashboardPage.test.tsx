import { describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthContext } from '../../../src/contexts/AuthContext'
import type { AuthContextValue } from '../../../src/contexts/AuthContext'
import { DashboardPage } from '../../../src/pages/DashboardPage'

function renderWithAuth(value: Partial<AuthContextValue> = {}) {
  const ctx: AuthContextValue = {
    user: { name: 'Yahir Ortiz', role: 'teacher' } as never,
    isAuthenticated: true,
    isLoading: false,
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
    ...value,
  }
  return render(
    <AuthContext.Provider value={ctx}>
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    </AuthContext.Provider>
  )
}

describe('DashboardPage', () => {
  it('renders the hero, pills, and resource grid', () => {
    renderWithAuth()
    expect(screen.getByTestId('hero')).toBeInTheDocument()
    expect(screen.getByText('Browse by category')).toBeInTheDocument()
    expect(screen.getByText('Explore resources')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Create with AI/i })).toBeInTheDocument()
    expect(screen.getAllByTestId('card-template').length).toBeGreaterThanOrEqual(1)
  })

  it('filters resources when a category pill is clicked', () => {
    renderWithAuth()
    const speakingPill = screen.getByRole('button', { name: /Speaking/i })
    fireEvent.click(speakingPill)
    expect(speakingPill).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(speakingPill)
    expect(speakingPill).toHaveAttribute('aria-pressed', 'false')
  })
})
