import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthContext } from '../../../src/contexts/AuthContext'
import type { AuthContextValue } from '../../../src/contexts/AuthContext'
import { TemplateLibraryPage } from '../../../src/pages/TemplateLibraryPage'

const authValue: AuthContextValue = {
  user: { name: 'Yahir', role: 'teacher' } as never,
  isAuthenticated: true,
  isLoading: false,
  login: vi.fn(),
  register: vi.fn(),
  logout: vi.fn(),
}

function renderLibrary() {
  return render(
    <AuthContext.Provider value={authValue}>
      <MemoryRouter>
        <TemplateLibraryPage />
      </MemoryRouter>
    </AuthContext.Provider>
  )
}

describe('TemplateLibraryPage', () => {
  it('renders the search, category pills, and a grid of cards', () => {
    renderLibrary()
    expect(screen.getByText('Template library')).toBeInTheDocument()
    expect(screen.getByLabelText('Search')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Speaking/i })).toBeInTheDocument()
    expect(screen.getAllByTestId('card-template').length).toBeGreaterThan(0)
  })
})
