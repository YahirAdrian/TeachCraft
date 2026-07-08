# Design System Contract

The design-system primitives are the building blocks of every page in the redesigned UI. Pages MUST compose primitives instead of redefining styles. This contract defines the props, visual states, and accessibility expectations for each primitive.

All primitives use the brand palette tokens exposed by Tailwind 4 (`sherwood-green-*`, `secondary-*`, `neon-carrot-*`) and follow the responsive rules in `quickstart.md`.

## Button

The unified button used for primary actions ("Sign in", "Generate with AI", "Create with AI", "Customize"), secondary actions ("Preview"), and social sign-in ("Continue with Google", "Continue with Microsoft").

### Variants

- `primary` — Solid `sherwood-green-600` background, white text. Used for the main call-to-action.
- `secondary` — Outlined with `sherwood-green-600` border and text on a white background. Used for "Preview" and "Sign in" outlined variants.
- `ghost` — Text-only with hover background. Used in navigation and tertiary actions.
- `social` — Outlined, full-width, with provider icon and label. Used for "Continue with Google" and "Continue with Microsoft".

### Sizes

- `sm` — Compact, used inside cards and pills.
- `md` — Default.
- `lg` — Used in hero sections and the auth form's primary submit.

### States

- `default`, `hover`, `focus`, `active`, `disabled`, `loading`.

### Accessibility

- Focus ring MUST be visible using `focus-visible:ring-2 ring-sherwood-green-500`.
- Disabled buttons MUST set `aria-disabled="true"`.

### Props (canonical)

- `variant: 'primary' | 'secondary' | 'ghost' | 'social'`
- `size: 'sm' | 'md' | 'lg'`
- `leadingIcon?: ImportedAsset` (icon shown to the left of the label)
- `trailingIcon?: ImportedAsset` (icon shown to the right of the label)
- `loading?: boolean`
- `disabled?: boolean`
- `onClick?: () => void`
- `as?: 'button' | 'a'` (defaults to `button`; use `a` for navigation actions)

## Input

Text input used in forms and the search bar.

### Variants

- `text` — Default text input.
- `email` — Email input with mail icon prefix.
- `password` — Password input with lock icon prefix and eye toggle.
- `search` — Search input with magnifier icon suffix and search button on the hero variant.

### States

- `default`, `hover`, `focus`, `error`, `disabled`.

### Visual Rules

- Label appears above the input.
- Error message appears below the input in `neon-carrot-600`.
- The search input on the hero has a wider, rounded shape and an adjacent search button.

### Accessibility

- Inputs MUST be associated with a `<label>` via `htmlFor`/`id` or wrapped.
- Error messages MUST be linked via `aria-describedby`.
- Focus ring MUST be visible.

### Props (canonical)

- `id: string`
- `label: string`
- `type: 'text' | 'email' | 'password' | 'search'`
- `value: string`
- `onChange: (value: string) => void`
- `placeholder?: string`
- `error?: string`
- `leadingIcon?: ImportedAsset`
- `trailingIcon?: ImportedAsset`
- `disabled?: boolean`
- `required?: boolean`

## Card

The unified card used for templates, hero blocks, and any content surface.

### Variants

- `template` — Template card with thumbnail, tags, title, description, and Preview/Customize actions.
- `feature` — Larger hero card or marketing card.
- `auth` — The right-column sign-in card on the login and register pages.

### Visual Rules

- Rounded corners (e.g., `rounded-2xl`) and subtle border or shadow.
- `template` card heights MUST be uniform within a grid; titles truncate to 2 lines and descriptions to 3 lines.
- Bookmark icon appears in the top-right of the `template` card on the dashboard.
- Preview and Customize actions appear in a row at the bottom of the `template` card.

### States

- `default`, `hover`, `focus-within`.

### Props (canonical)

- `variant: 'template' | 'feature' | 'auth'`
- `thumbnail?: ImportedAsset`
- `title: string`
- `description?: string`
- `tags?: Tag[]` — Each tag is `{ label: string; tone: 'category' | 'level' | 'audience' }`
- `meta?: { uses?: number; timeMinutes?: number; bookmarked?: boolean }`
- `actions?: Action[]` — Each action is `{ id: 'preview' | 'customize'; onClick: () => void }`
- `children?: ReactNode` — Used for `auth` and `feature` variants.

## Pill

A filter chip used in the dashboard's "Browse by category" row.

### Variants

- `category` — Used in the category filter row.
- `tag` — Used inside template cards (e.g., "Speaking", "A2", "Teenagers").

### States

- `default`, `active` (filled with `sherwood-green-600`), `hover`, `focus`.

### Visual Rules

- Pill border radius is fully rounded (`rounded-full`).
- Active pill uses `sherwood-green-600` background and white text.
- Tag pills (level, audience) use lighter tints of the brand palette.

### Props (canonical)

- `variant: 'category' | 'tag'`
- `label: string`
- `icon?: ImportedAsset`
- `active?: boolean`
- `onClick?: () => void`

## Header (PublicLayout)

The top header for logged-out users.

### Structure

- Left: TeachCraft logo.
- Center/right: Navigation links (Worksheets, Contribute, About).
- Right: Login and Sign in buttons.

### Visual Rules

- White background with subtle bottom border.
- Responsive: navigation collapses into a hamburger menu below 768px.
- Logo is imported from `@assets/logo/logo-color.svg` (or the appropriate variant).

### Props (canonical)

- `logo: ImportedAsset`
- `navigationItems: NavigationItem[]`
- `onLogin: () => void`
- `onSignIn: () => void`
- `onMenuToggle?: () => void`

## Sidebar (DashboardLayout)

The left sidebar for authenticated users.

### Structure

- Top: TeachCraft logo.
- Middle: Navigation items (Home, Explore, Saved, Creations, My courses).
- Bottom: User profile footer with name and role.

### Visual Rules

- Fixed width on desktop; collapses into a slide-in menu on mobile triggered from the dashboard header.
- Active item highlighted with `sherwood-green-600` background and white text.
- User profile footer shows name and role in a single line; avatar (if present) is a circular image.

### Props (canonical)

- `logo: ImportedAsset`
- `navigationItems: NavigationItem[]`
- `user: { name: string; role: 'teacher' | 'admin'; avatar?: ImportedAsset }`
- `activeRoute: string`
- `onNavigate: (route: string) => void`

## Hero

The hero block used on the homepage and dashboard.

### Variants

- `guest` — Headline "Create personalized English worksheets in seconds," supporting subline, search input, and "Generate with AI" button.
- `dashboard` — Same content as `guest` but the primary button is relabeled "Create with AI."

### Visual Rules

- Background image is the hero illustration from `@assets/backgrounds/hero.png` (or placeholder if missing).
- Rounded corners and a soft overlay to keep text legible.
- Headline uses a large responsive type scale (e.g., `text-4xl md:text-5xl lg:text-6xl`).

### Props (canonical)

- `variant: 'guest' | 'dashboard'`
- `background?: ImportedAsset`
- `headline: string`
- `subline: string`
- `primaryAction: { label: string; onClick: () => void; icon?: ImportedAsset }`
- `searchPlaceholder?: string`
- `onSearch?: (query: string) => void`

## AuthLayout

The split-screen layout for the login and register pages.

### Structure

- Left column: marketing headline, supporting copy, hero image of worksheet samples, and a "Trusted by thousands of teachers" badge.
- Right column: sign-in / sign-up card with title, form fields, primary action, optional social sign-in row, and a footer link ("Don't have an account? Create one" or "Already have an account? Sign in").
- Page footer: Terms of Service, Privacy Policy, Contact Us.

### Visual Rules

- Two-column split at ≥1024px; left column hidden at <768px; stacked at ≥768px and <1024px with the form first.
- Trust badge uses `sherwood-green-50` background and `sherwood-green-600` border.
- The "or continue with" divider uses a horizontal rule on both sides of the label.

### Props (canonical)

- `marketing: { headline: string; subline: string; hero: ImportedAsset; trustBadge?: ReactNode }`
- `form: ReactNode`
- `footer: { terms: ImportedAsset | string; privacy: ImportedAsset | string; contact: ImportedAsset | string }`
- `altLink: { message: string; cta: string; onClick: () => void }`

## ImportedAsset

A type alias representing the import of an image or icon. Per FR-011, every icon and asset is imported from its own file; if the file is missing, the import remains in the source and the asset renders as a broken image or placeholder.

- `type ImportedAsset = string` — A path or import URL (e.g., `import logo from '@/assets/logo/logo-color.svg'` resolved to a string).
- Pages MUST render `ImportedAsset` values through a single helper (e.g., `<Asset src={value} alt="..." />`) that handles missing files uniformly.

## Theming Tokens

- Brand primary: `sherwood-green-50…950`
- Brand secondary: `secondary-50…950` (blue)
- Brand accent: `neon-carrot-50…950` (orange)
- Typography: system font stack with a brand display face for headlines (loaded from a web font or a system fallback if not available).
- Radii: `rounded-xl` for inputs and buttons; `rounded-2xl` for cards and hero blocks; `rounded-full` for pills and avatars.
- Elevation: subtle shadow on cards, larger shadow on hover.
