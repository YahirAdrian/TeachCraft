import { useAuth } from '../hooks/useAuth'
import { Button } from '../components/ui/Button'

export function DashboardPage() {
  const { user, logout } = useAuth()

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome, {user?.name}
            </h1>
            <p className="text-gray-600 mt-1">Role: {user?.role}</p>
          </div>
          <Button onClick={logout} variant="secondary">
            Log out
          </Button>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Getting Started
          </h2>
          <p className="text-gray-600">
            Your TeachCraft account is ready. Future features such as worksheet
            templates and AI-powered content generation will be available here.
          </p>
        </div>
      </div>
    </div>
  )
}
