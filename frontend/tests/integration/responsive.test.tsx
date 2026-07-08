import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AuthContext } from '../../src/contexts/AuthContext'
import type { AuthContextValue } from '../../src/contexts/AuthContext'
import { AuthLayout } from '../../src/components/layout/AuthLayout'
import { HomePage } from '../../src/pages/HomePage'
import { PublicLayout } from '../../src/components/layout/PublicLayout'

const guestAuth: AuthContextValue = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  login: () => Promise.resolve(),
  register: () => Promise.resolve(),
  logout: () => Promise.resolve(),
}

function renderHome() {
  return render(
    <AuthContext.Provider value={guestAuth}>
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  )
}

function renderAuth() {
  return render(
    <AuthContext.Provider value={guestAuth}>
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<div>login</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  )
}

describe('responsive integration', () => {
  it('homepage renders the hero and resource grid without horizontal scroll containers', () => {
    const { container } = renderHome()
    expect(screen.getByTestId('hero')).toBeInTheDocument()
    expect(screen.getByText('Explore resources')).toBeInTheDocument()
    // No element should have an explicit horizontal scroll class
    const offenders = container.querySelectorAll('.overflow-x-auto, .overflow-x-scroll')
    expect(offenders.length).toBe(0)
  })

  it('auth layout renders the marketing column, sign-in card, and footer', () => {
    renderAuth()
    expect(screen.getByTestId('auth-layout')).toBeInTheDocument()
    expect(screen.getByTestId('trust-badge')).toBeInTheDocument()
    expect(screen.getByTestId('footer')).toBeInTheDocument()
  })
})
