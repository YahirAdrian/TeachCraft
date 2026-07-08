import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Button } from '../../../src/components/ui/Button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
  })

  it('applies the primary variant by default', () => {
    render(<Button>Primary</Button>)
    const button = screen.getByRole('button', { name: 'Primary' })
    expect(button.className).toMatch(/sherwood-green-600/)
  })

  it('applies the secondary variant', () => {
    render(<Button variant="secondary">Secondary</Button>)
    expect(screen.getByRole('button', { name: 'Secondary' }).className).toMatch(/border/)
  })

  it('applies the social variant', () => {
    render(<Button variant="social">Social</Button>)
    const button = screen.getByRole('button', { name: 'Social' })
    expect(button.className).toMatch(/w-full/)
  })

  it('disables the button when loading', () => {
    render(<Button loading>Loading</Button>)
    expect(screen.getByRole('button', { name: 'Loading' })).toBeDisabled()
  })

  it('disables the button when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>)
    expect(screen.getByRole('button', { name: 'Disabled' })).toBeDisabled()
  })

  it('renders leading and trailing icons', () => {
    render(
      <Button
        leadingIcon={<span data-testid="leading">L</span>}
        trailingIcon={<span data-testid="trailing">T</span>}
      >
        With icons
      </Button>
    )
    expect(screen.getByTestId('leading')).toBeInTheDocument()
    expect(screen.getByTestId('trailing')).toBeInTheDocument()
  })
})
