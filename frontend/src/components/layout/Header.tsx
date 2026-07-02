import { useAuth } from '../../hooks/useAuth'

export function Header() {
  const { user, isAuthenticated, logout } = useAuth()

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <a href="/" className="text-xl font-bold text-indigo-600">
          TeachCraft
        </a>
        <nav className="flex items-center gap-6">
          <a href="/" className="text-gray-700 hover:text-indigo-600">
            Home
          </a>
          {isAuthenticated ? (
            <>
              <a href="/dashboard" className="text-gray-700 hover:text-indigo-600">
                Dashboard
              </a>
              {user?.role === 'admin' && (
                <a href="/users" className="text-gray-700 hover:text-indigo-600">
                  Users
                </a>
              )}
              <button
                onClick={logout}
                className="text-gray-700 hover:text-indigo-600"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <a href="/login" className="text-gray-700 hover:text-indigo-600">
                Log in
              </a>
              <a
                href="/register"
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
              >
                Register
              </a>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
