import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Hero } from '../components/ui/Hero'
import { Pill } from '../components/ui/Pill'
import { Card } from '../components/ui/Card'
import { categoryPills } from '../data/category-pills'
import { templateCards } from '../data/template-cards'

/**
 * Authenticated dashboard (US2). Renders the `Hero` (variant `dashboard`),
 * the "Browse by category" pill row, and an "Explore resources" grid of
 * template cards per `assets/mockup/home (logged in).png`. The layout is
 * provided by `DashboardLayout`, which is mounted at `/dashboard` in the
 * router.
 */
export function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filtered = activeCategory
    ? templateCards.filter((c) => c.category.toLowerCase() === activeCategory.toLowerCase())
    : templateCards.slice(0, 4)

  return (
    <div className="p-4 md:p-8" data-testid="dashboard-page">
      <Hero
        variant="dashboard"
        primaryAction={{
          label: 'Create with AI',
          onClick: () => navigate('/explore'),
        }}
      />

      <section className="mt-10" aria-labelledby="browse-by-category">
        <div className="flex items-center justify-between mb-4">
          <h2 id="browse-by-category" className="text-lg font-semibold text-gray-900">
            Browse by category
          </h2>
          <a
            href="/explore"
            className="text-sm font-medium text-sherwood-green-700 hover:text-sherwood-green-800"
          >
            View all &gt;
          </a>
        </div>
        <div className="flex flex-wrap gap-2">
          {categoryPills.map((pill) => (
            <Pill
              key={pill.id}
              label={pill.label}
              icon={pill.icon}
              active={activeCategory === pill.id}
              onClick={() =>
                setActiveCategory((current) => (current === pill.id ? null : pill.id))
              }
            />
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="explore-resources">
        <div className="flex items-center justify-between mb-4">
          <h2 id="explore-resources" className="text-lg font-semibold text-gray-900">
            Explore resources
          </h2>
          <a
            href="/explore"
            className="text-sm font-medium text-sherwood-green-700 hover:text-sherwood-green-800"
          >
            View all templates &gt;
          </a>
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
                { id: 'preview', label: 'Preview', onClick: () => navigate(`/explore`) },
                { id: 'customize', label: 'Customize', onClick: () => navigate(`/explore`) },
              ]}
            />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-sm text-gray-500 mt-4">
            No resources in this category yet. Try another category.
          </p>
        )}
      </section>

      {user && (
        <p className="text-xs text-gray-400 mt-8" aria-hidden="true">
          Signed in as {user.name}
        </p>
      )}
    </div>
  )
}
