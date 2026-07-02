import { render, screen } from '@testing-library/react'
import { AuthProvider } from '../../../../src/contexts/AuthContext'
import { MainLayout } from '../../../../src/components/layout/MainLayout'

describe('MainLayout', () => {
  it('renders header and footer', () => {
    render(
      <AuthProvider>
        <MainLayout>
          <div>Content</div>
        </MainLayout>
      </AuthProvider>
    )

    expect(screen.getByText('TeachCraft')).toBeInTheDocument()
    expect(screen.getByText(/All rights reserved/)).toBeInTheDocument()
    expect(screen.getByText('Content')).toBeInTheDocument()
  })
})
