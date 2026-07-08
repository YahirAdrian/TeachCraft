import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Pill } from '../components/ui/Pill'
import { Input } from '../components/ui/Input'
import { EmptyState } from '../components/ui/EmptyState'
import { categoryPills } from '../data/category-pills'
import { templateCards } from '../data/template-cards'

/**
 * Template library page (US4). Renders a search field, a category filter
 * row, a responsive grid of template cards, and an empty state when no
 * cards match the active filter.
 */
export function TemplateLibraryPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return templateCards.filter((c) => {
      const matchesQuery = query
        ? c.title.toLowerCase().includes(query.toLowerCase()) ||
          c.description.toLowerCase().includes(query.toLowerCase())
        : true
      const matchesCategory = activeCategory
        ? c.category.toLowerCase() === activeCategory.toLowerCase()
        : true
      return matchesQuery && matchesCategory
    })
  }, [query, activeCategory])

  const clearFilters = () => {
    setQuery('')
    setActiveCategory(null)
  }

  return (
    <div className="p-4 md:p-8" data-testid="template-library">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Template library</h1>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 max-w-md">
            <Input
              type="search"
              label="Search"
              placeholder="Search templates..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="mb-0"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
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

        {filtered.length > 0 ? (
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
                  { id: 'preview', label: 'Preview', onClick: () => navigate('/login') },
                  {
                    id: 'customize',
                    label: 'Customize',
                    onClick: () => navigate('/login'),
                  },
                ]}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No templates match your filters"
            message="Try clearing the search or selecting a different category."
            action={{ label: 'Clear filters', onClick: clearFilters }}
          />
        )}
      </div>
    </div>
  )
}
