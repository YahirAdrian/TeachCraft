import { renderHook } from '@testing-library/react'
import { ReactNode } from 'react'
import { AuthProvider } from '../../../src/contexts/AuthContext'
import { useAuth } from '../../../src/hooks/useAuth'

const wrapper = ({ children }: { children: ReactNode }) => (
  <AuthProvider>{children}</AuthProvider>
)

describe('useAuth', () => {
  it('returns auth context value', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper })

    expect(typeof result.current.login).toBe('function')
    expect(typeof result.current.register).toBe('function')
    expect(typeof result.current.logout).toBe('function')

    await new Promise((resolve) => setTimeout(resolve, 0))

    expect(result.current.isAuthenticated).toBe(false)
    expect(result.current.isLoading).toBe(false)
  })

  it('throws when used outside AuthProvider', () => {
    expect(() => renderHook(() => useAuth())).toThrow(
      'useAuth must be used within an AuthProvider'
    )
  })
})
