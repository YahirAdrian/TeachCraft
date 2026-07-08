import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AuthLayout } from '../../../src/components/layout/AuthLayout'

function renderAuthAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path={path} element={<div>auth content</div>} />
        </Route>
      </Routes>
    </MemoryRouter>
  )
}

describe('AuthLayout', () => {
  it('renders the marketing column and the auth card', () => {
    renderAuthAt('/test')
    expect(screen.getByText(/Create personalized English worksheets/i)).toBeInTheDocument()
    expect(screen.getByTestId('auth-layout')).toBeInTheDocument()
    expect(screen.getByTestId('trust-badge')).toBeInTheDocument()
    expect(screen.getByTestId('footer')).toBeInTheDocument()
  })
})
