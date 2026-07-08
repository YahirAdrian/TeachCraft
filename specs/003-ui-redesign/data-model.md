# Data Model: UI Redesign

## Overview

The UI Redesign is a presentation-layer change. The persistent data model in the database is not modified by this feature. This document captures the **view-model entities** that the redesigned UI consumes and renders, so the frontend contract is explicit and the pages can be built without coupling to specific API responses.

## Entity: TemplateCard

A visual representation of a worksheet template as it appears in the homepage, dashboard, and template library grids.

### Attributes

| Field | Type | Required | Default | Notes |
|-------|------|----------|---------|-------|
| id | string | yes | - | Stable identifier used for keys and routing |
| title | string | yes | - | Display title, truncated to 2 lines in the card |
| description | string | yes | - | Short summary, truncated to 3 lines |
| thumbnail | string (URL or import) | yes | - | Path to the thumbnail image (e.g., `/templates/guess-who.png`) |
| category | string (enum) | yes | - | One of: Speaking, Grammar, Vocabulary, Reading, Listening, Games, Icebreakers, Flashcards, Quizzes |
| level | string (enum) | yes | - | CEFR level: A1, A2, B1, B2, C1, C2 |
| timeMinutes | number | no | null | Estimated completion time in minutes |
| uses | number | no | 0 | Number of times the template has been used |
| bookmarked | boolean | no | false | Whether the current user has bookmarked it (auth required) |
| actions | array of Action | yes | - | At minimum: `preview` and `customize` |

### Validation Rules

- `title` and `description` MUST be non-empty strings.
- `category` MUST match one of the defined category values.
- `level` MUST match a CEFR value.
- `thumbnail` MUST be a valid asset path; if the file is missing, the card renders a placeholder (per FR-011).
- `actions` MUST include both `preview` and `customize` for every card on the homepage, dashboard, and library.

### Relationships

- A `TemplateCard` is rendered from a `Template` resource served by the future template API. For this feature the data is sourced from a static seed or fixture so the redesign is independent of the API.
- A `TemplateCard` may appear in the dashboard's "Explore resources" section as a featured card.

### States

- `default` — resting state.
- `hover` / `focus` — elevation or highlight applied; both `preview` and `customize` remain accessible.
- `bookmarked` — bookmark icon is filled (dashboard variant only).

## Entity: CategoryPill

A filter chip representing a worksheet category, used in the dashboard's "Browse by category" row.

### Attributes

| Field | Type | Required | Default | Notes |
|-------|------|----------|---------|-------|
| id | string | yes | - | Stable identifier (e.g., `speaking`, `grammar`) |
| label | string | yes | - | Display text (e.g., "Speaking") |
| icon | string (URL or import) | yes | - | Path to the icon; placeholder if missing |
| active | boolean | no | false | Whether the pill is currently selected |

### Validation Rules

- `label` MUST be a non-empty string.
- `icon` MUST be a valid asset path; missing files render a placeholder.

### Relationships

- A `CategoryPill` filters the resource grid; the active pill's category is applied to the current view.

### States

- `default` — outline style.
- `active` — filled style with brand color background.
- `hover` / `focus` — visible focus ring and color change.

## Entity: NavigationItem

An entry in the top header (public) or sidebar (authenticated) navigation.

### Attributes

| Field | Type | Required | Default | Notes |
|-------|------|----------|---------|-------|
| id | string | yes | - | Stable identifier (e.g., `home`, `explore`) |
| label | string | yes | - | Display text |
| icon | string (URL or import) | yes | - | Path to the icon; placeholder if missing |
| route | string | yes | - | Target route (e.g., `/explore`, `/saved`) |
| visibility | string (enum) | yes | - | One of: `public`, `authenticated` |

### Validation Rules

- `label` and `route` MUST be non-empty.
- `visibility` MUST be either `public` or `authenticated`.

### Relationships

- Public navigation items appear only in the top header.
- Authenticated navigation items appear only in the sidebar.

### States

- `default`, `hover`, `focus`, `active` — visual state tied to the active route.

## Entity: PaletteToken

A named color variable from `@assets/palette.css` exposed through the Tailwind 4 theme.

### Attributes

| Field | Type | Required | Default | Notes |
|-------|------|----------|---------|-------|
| name | string | yes | - | Token name (e.g., `sherwood-green-500`) |
| hex | string | yes | - | Hex value (e.g., `#1cad79`) |
| family | string (enum) | yes | - | One of: `sherwood-green`, `secondary`, `neon-carrot` |
| step | number | yes | - | Numeric ramp step (50, 100, …, 950) |
| usage | string (enum) | yes | - | One of: `primary`, `secondary`, `accent` |

### Validation Rules

- `name` MUST be unique across the palette.
- `hex` MUST be a valid 6-digit hex color.
- `step` MUST be one of the documented ramp values.
- `usage` MUST match the family: `sherwood-green` is `primary`, `secondary` is `secondary`, `neon-carrot` is `accent`.

### Relationships

- `PaletteToken` instances are aggregated by family; the Tailwind 4 `@theme` block exposes each family as utility classes (e.g., `bg-sherwood-green-500`, `text-secondary-700`, `border-neon-carrot-400`).

## Entity: UserProfileFooter

Footer of the authenticated sidebar showing the user's name and role.

### Attributes

| Field | Type | Required | Default | Notes |
|-------|------|----------|---------|-------|
| name | string | yes | - | User's display name |
| role | string (enum) | yes | - | One of: `teacher`, `admin` |
| avatar | string (URL or import) | no | null | Optional avatar; placeholder if missing or null |

### Validation Rules

- `name` MUST be a non-empty string.
- `role` MUST be one of the known roles.

### Relationships

- Backed by the authenticated user context established in the project foundation. The footer is presentation-only; it does not duplicate the user data model.

### States

- `default` — resting state.
- `menu-open` — when the kebab menu is expanded (future, out of scope for this feature).

## Entity: AuthFormFields (Login / Register)

The fields rendered inside the split-screen auth layout.

### Attributes (Login)

| Field | Type | Required | Default | Notes |
|-------|------|----------|---------|-------|
| email | string | yes | - | Email input with mail icon prefix |
| password | string | yes | - | Password input with lock icon and eye toggle |
| rememberMe | boolean | no | false | Checkbox labeled "Remember me" |
| forgotPasswordHref | string | yes | - | Link to password recovery (placeholder for now) |

### Attributes (Register)

| Field | Type | Required | Default | Notes |
|-------|------|----------|---------|-------|
| name | string | yes | - | Display name input |
| email | string | yes | - | Email input |
| password | string | yes | - | Password input |
| passwordConfirmation | string | yes | - | Password confirmation input |

### Validation Rules

- `email` MUST be a valid email format on submit.
- `password` MUST satisfy the project foundation's complexity rules (minimum 8 characters with at least one uppercase letter, one lowercase letter, and one number).
- `passwordConfirmation` MUST match `password`.

### Relationships

- Forms submit to the existing auth endpoints defined in the project foundation; this feature does not modify the API contract.

## State Transitions (Page-Level)

- **Homepage (guest) → Dashboard**: Logged-out users clicking "Sign in" or "Generate with AI" are routed through the auth flow and end up on the dashboard if authenticated.
- **Login → Register**: Clicking "Create one" navigates to the registration page using the same visual language.
- **Dashboard → Login (logged out)**: Visiting a protected route while logged out redirects to the login page.
- **Library filters**: Changing a category pill updates the active filter and re-renders the grid; the URL reflects the active filter for shareability (future enhancement).

## Future Extensibility

- `TemplateCard` will be backed by a real `Template` API once the template engine feature ships; the view model is the stable contract.
- `PaletteToken` will be auto-generated from `palette.css` to keep the design system in sync with the design source.
- The split-screen `AuthLayout` can be reused for password recovery and email verification pages.
