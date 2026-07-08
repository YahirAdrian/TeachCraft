import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { SocialButton } from '../components/ui/SocialButton'

/**
 * Login page (US3). Renders the sign-in card content for the `AuthLayout`
 * per `assets/mockup/login.png`. The split-screen marketing column is
 * provided by the layout.
 */
export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await login(email, password)
      navigate('/dashboard')
    } catch {
      setError('Invalid login credentials.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div data-testid="login-page">
      <h1 className="text-2xl font-bold text-center text-gray-900 mb-2">Welcome back!</h1>
      <p className="text-center text-sm text-gray-600 mb-6">
        Sign in to access your worksheets and courses.
      </p>

      {error && (
        <div
          role="alert"
          className="mb-4 p-3 bg-neon-carrot-50 text-neon-carrot-700 rounded-md text-sm"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <Input
          label="Email address"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          leadingIcon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l9 6 9-6m-18 0v8a2 2 0 002 2h14a2 2 0 002-2V8m-18 0V6a2 2 0 012-2h14a2 2 0 012 2v2" />
            </svg>
          }
        />
        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
          leadingIcon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c1.66 0 3-1.34 3-3V5a3 3 0 10-6 0v3c0 1.66 1.34 3 3 3zm6 0H6a2 2 0 00-2 2v7a2 2 0 002 2h12a2 2 0 002-2v-7a2 2 0 00-2-2z" />
            </svg>
          }
          trailingIcon={
            <button
              type="button"
              aria-label="Show password"
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          }
        />

        <div className="flex items-center justify-between mb-4 text-sm">
          <label className="flex items-center gap-2 text-gray-700">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 text-sherwood-green-600 border-gray-300 rounded focus:ring-sherwood-green-500"
            />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-sherwood-green-700 hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>

      <div className="my-6 flex items-center text-xs text-gray-400">
        <hr className="flex-1 border-gray-200" />
        <span className="px-3">or continue with</span>
        <hr className="flex-1 border-gray-200" />
      </div>

      <div className="space-y-3">
        <SocialButton
          provider="google"
          label="Continue with Google"
          onClick={() => setError('Google sign-in is not configured in this build.')}
        />
        <SocialButton
          provider="microsoft"
          label="Continue with Microsoft"
          onClick={() => setError('Microsoft sign-in is not configured in this build.')}
        />
      </div>

      <p className="mt-6 text-center text-sm text-gray-600">
        Don't have an account?{' '}
        <Link to="/register" className="text-sherwood-green-700 hover:underline font-medium">
          Create one
        </Link>
      </p>
    </div>
  )
}
