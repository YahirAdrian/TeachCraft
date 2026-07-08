import { render, screen } from '@testing-library/react'
import { AuthProvider } from '../../../../src/contexts/AuthProvider'
import { Header } from '../../../../src/components/layout/Header'

describe('Header', () => {
  it('shows public navigation when logged out', () => {
    render(
      <AuthProvider>
        <Header />
      </AuthProvider>
    )

    expect(screen.getByText('Log in')).toBeInTheDocument()
    expect(screen.getByText('Register')).toBeInTheDocument()
  })
})
