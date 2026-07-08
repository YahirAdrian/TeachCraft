import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Pill } from '../../../src/components/ui/Pill'

describe('Pill', () => {
  it('renders a span by default', () => {
    render(<Pill label="Speaking" />)
    expect(screen.getByTestId('pill').tagName).toBe('SPAN')
  })

  it('renders a button when onClick is provided', () => {
    render(<Pill label="Grammar" onClick={() => {}} active />)
    const button = screen.getByTestId('pill')
    expect(button.tagName).toBe('BUTTON')
    expect(button).toHaveAttribute('aria-pressed', 'true')
  })

  it('applies active styles when active', () => {
    render(<Pill label="Active" onClick={() => {}} active />)
    expect(screen.getByTestId('pill').className).toMatch(/sherwood-green-600/)
  })
})
