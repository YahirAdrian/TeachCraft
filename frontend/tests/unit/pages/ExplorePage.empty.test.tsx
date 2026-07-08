import { describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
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

describe('TemplateLibraryPage empty state', () => {
  it('renders the empty state with a Clear filters action when no templates match', () => {
    renderLibrary()
    const search = screen.getByLabelText('Search')
    fireEvent.change(search, { target: { value: 'zzzzzzz-no-match' } })
    expect(screen.getByTestId('empty-state')).toBeInTheDocument()
    expect(screen.getByText('Clear filters')).toBeInTheDocument()
  })
})
