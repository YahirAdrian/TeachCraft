import { Button } from '../components/ui/Button'

export function HomePage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Welcome to TeachCraft
      </h1>
      <p className="text-lg text-gray-600 mb-8 max-w-2xl">
        An AI-powered platform for English teachers to create, customize, and
        share print-friendly learning materials.
      </p>
      <div className="flex gap-4">
        <a href="/register">
          <Button>Get started</Button>
        </a>
        <a href="/login">
          <Button variant="secondary">Log in</Button>
        </a>
      </div>
    </div>
  )
}
