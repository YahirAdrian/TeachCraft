import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SocialButton } from '../../../src/components/ui/SocialButton'

describe('SocialButton', () => {
  it('renders the Google social button', () => {
    render(<SocialButton provider="google" label="Continue with Google" onClick={() => {}} />)
    expect(screen.getByText('Continue with Google')).toBeInTheDocument()
  })

  it('renders the Microsoft social button', () => {
    render(<SocialButton provider="microsoft" label="Continue with Microsoft" onClick={() => {}} />)
    expect(screen.getByText('Continue with Microsoft')).toBeInTheDocument()
  })
})
