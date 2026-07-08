import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Hero } from '../../../src/components/ui/Hero'

describe('Hero', () => {
  it('renders the guest variant with Generate with AI', () => {
    render(
      <Hero
        headline="Create personalized English worksheets in seconds"
        highlightedText="in seconds"
        subline="Find templates, customize activities with AI, and download print-ready materials."
        primaryAction={{ label: 'Generate with AI', onClick: () => {} }}
      />
    )
    expect(screen.getByText('Create personalized English', { exact: false })).toBeInTheDocument()
    expect(screen.getByText('in seconds')).toBeInTheDocument()
    expect(screen.getByText(/Find templates/i)).toBeInTheDocument()
  })

  it('renders the dashboard variant with Create with AI', () => {
    render(
      <Hero
        variant="dashboard"
        headline="Create personalized English worksheets in seconds"
        highlightedText="in seconds"
        primaryAction={{ label: 'Create with AI', onClick: () => {} }}
      />
    )
    expect(screen.getByRole('button', { name: 'Create with AI' })).toBeInTheDocument()
  })

  it('renders the search input', () => {
    render(
      <Hero
        headline="Headline"
        primaryAction={{ label: 'Generate with AI', onClick: () => {} }}
        onSearch={() => {}}
      />
    )
    expect(screen.getByLabelText('Search worksheets')).toBeInTheDocument()
  })
})
