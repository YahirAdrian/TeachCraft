import { categories } from './categories'

/**
 * Re-exports the static category list as `CategoryPill` data. Each item
 * carries the id, label, and emoji icon used by the dashboard's
 * "Browse by category" row. See
 * `specs/003-ui-redesign/data-model.md#entity-categorypill`.
 */
export const categoryPills = categories.map((c) => ({
  id: c.id,
  label: c.label,
  icon: <span aria-hidden="true">{c.icon}</span>,
}))

export type CategoryPill = (typeof categoryPills)[number]
