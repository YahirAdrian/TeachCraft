# TeachCraft Frontend

React + TypeScript + Vite + Tailwind CSS 4.

## Setup

```bash
cd frontend
npm install
```

If the lockfile is out of sync or Tailwind 4 is missing:

```bash
npm uninstall tailwindcss
npm install -D tailwindcss@^4.0.0 @tailwindcss/vite
```

## Tailwind 4

Tailwind 4 uses **CSS-first** configuration. The brand palette is defined in
`src/index.css` under `@theme`, sourcing the colors from
[`assets/palette.css`](../assets/palette.css). The legacy
`tailwind.config.js` has been removed.

Vite wires Tailwind 4 through the `@tailwindcss/vite` plugin in
`vite.config.ts`; `postcss.config.js` no longer needs the `tailwindcss`
plugin.

## Design system

The shared design-system primitives live in `src/components/ui/`:

- `Asset` — image/asset helper with a missing-file placeholder fallback.
- `Button`, `Input`, `Card`, `Pill`, `Hero`, `TrustBadge`,
  `SocialButton`, `EmptyState` — the visual primitives consumed by the
  pages and layouts.
- The full contract is in
  [`specs/003-ui-redesign/contracts/design-system.md`](../specs/003-ui-redesign/contracts/design-system.md).

The top-level layouts in `src/components/layout/`:

- `PublicLayout` — top header for the guest homepage and public pages.
- `AuthLayout` — split-screen marketing + form for login/register.
- `DashboardLayout` — sidebar + content for authenticated routes.
- `Header`, `Sidebar`, `Footer` — building blocks used by the layouts.

## Assets

The top-level `assets/` folder is mirrored into:

- `frontend/src/assets/` so Vite can bundle the brand assets (logos,
  icons, backgrounds, worksheet thumbnails).
- `backend/assets/` so backend tooling and Laravel code can reference the
  same resources.

To refresh both mirrors, run:

```bash
node frontend/scripts/sync-assets.mjs
```

Per FR-011, the build does NOT fail when an individual asset file is
missing. The `Asset` helper renders a placeholder of the expected
dimensions and the reference remains in the source so the file can be
added later.

## Scripts

```bash
npm run dev       # Vite dev server
npm run build     # Type-check and build for production
npm run preview   # Preview the production build
npm run test      # Vitest unit tests
npm run lint      # Oxlint
```

## Routes

| Path        | Layout            | Page                |
|-------------|-------------------|---------------------|
| `/`         | `PublicLayout`    | `HomePage`          |
| `/login`    | `AuthLayout`      | `LoginPage`         |
| `/register` | `AuthLayout`      | `RegisterPage`      |
| `/dashboard`| `DashboardLayout` | `DashboardPage`     |
| `/explore`  | `DashboardLayout` | `TemplateLibraryPage` |
| `/users`    | `MainLayout`      | `UsersPage`         |
