import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../../../../src/contexts/AuthProvider'
import { MainLayout } from '../../../../src/components/layout/MainLayout'

describe('MainLayout', () => {
  it('renders header, footer, and routed content', () => {
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/']}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<div>Content</div>} />
            </Route>
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    )

    expect(screen.getByText('Teach')).toBeInTheDocument()
    expect(screen.getByText('Craft')).toBeInTheDocument()
    expect(screen.getByText('Content')).toBeInTheDocument()
  })
})
