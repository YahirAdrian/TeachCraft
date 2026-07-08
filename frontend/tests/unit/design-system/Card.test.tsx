import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Card } from '../../../src/components/ui/Card'

describe('Card', () => {
  it('renders the title', () => {
    render(<Card title="Guess Who!" description="Speaking practice game" />)
    expect(screen.getByText('Guess Who!')).toBeInTheDocument()
    expect(screen.getByText('Speaking practice game')).toBeInTheDocument()
  })

  it('renders tags with the correct tone', () => {
    render(
      <Card
        title="Tagged"
        tags={[
          { label: 'Speaking', tone: 'category' },
          { label: 'A2', tone: 'level' },
          { label: 'Teenagers', tone: 'audience' },
        ]}
      />
    )
    expect(screen.getByText('Speaking')).toBeInTheDocument()
    expect(screen.getByText('A2')).toBeInTheDocument()
    expect(screen.getByText('Teenagers')).toBeInTheDocument()
  })

  it('renders preview and customize actions', () => {
    render(
      <Card
        title="With actions"
        actions={[
          { id: 'preview', label: 'Preview', onClick: () => {} },
          { id: 'customize', label: 'Customize', onClick: () => {} },
        ]}
      />
    )
    expect(screen.getByText('Preview')).toBeInTheDocument()
    expect(screen.getByText('Customize')).toBeInTheDocument()
  })

  it('renders meta uses and time', () => {
    render(<Card title="Meta" meta={{ uses: 245, timeMinutes: 20 }} />)
    expect(screen.getByText('👥 245 uses')).toBeInTheDocument()
    expect(screen.getByText('⏱ 20 min')).toBeInTheDocument()
  })

  it('renders the auth variant with children', () => {
    render(
      <Card variant="auth">
        <p>Auth content</p>
      </Card>
    )
    expect(screen.getByTestId('card-auth')).toBeInTheDocument()
    expect(screen.getByText('Auth content')).toBeInTheDocument()
  })
})
