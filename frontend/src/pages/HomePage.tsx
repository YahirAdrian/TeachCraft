import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Hero } from '../components/ui/Hero'
import { Card } from '../components/ui/Card'
import { templateCards } from '../data/template-cards'

/**
 * Guest homepage (US1). Renders the `Hero`, the search input, the AI
 * call-to-action, and an "Explore resources" grid of template cards per
 * `assets/mockup/Home (guest).png`.
 */
export function HomePage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const filtered = query
    ? templateCards.filter(
        (c) =>
          c.title.toLowerCase().includes(query.toLowerCase()) ||
          c.description.toLowerCase().includes(query.toLowerCase())
      )
    : templateCards.slice(0, 4)

  return (
    <div className="bg-white" data-testid="home-page">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Hero
          variant="guest"
          primaryAction={{
            label: 'Generate with AI',
            onClick: () => navigate('/login'),
          }}
          onSearch={setQuery}
        />

        <section className="mt-12" aria-labelledby="explore-heading">
          <div className="flex items-center justify-between mb-6">
            <h2 id="explore-heading" className="text-2xl font-bold text-sherwood-green-800">
              Explore resources
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((card) => (
              <Card
                key={card.id}
                variant="template"
                thumbnail={card.thumbnail}
                thumbnailAlt={card.title}
                title={card.title}
                description={card.description}
                tags={card.tags}
                meta={{ uses: card.uses, timeMinutes: card.timeMinutes }}
                actions={[
                  {
                    id: 'preview',
                    label: 'Preview',
                    onClick: () => navigate('/login'),
                  },
                  {
                    id: 'customize',
                    label: 'Customize',
                    onClick: () => navigate('/login'),
                  },
                ]}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
