# Layouts Contract

The redesign introduces three top-level layouts. Each layout owns its own navigation and content region and is mounted by the React Router at the corresponding route group.

## PublicLayout

Used for routes accessible to logged-out users: `/`, `/about`, `/contribute`, `/worksheets` (public variant).

### Composition

- `Header` (top) — see `design-system.md#header`
- `<Outlet />` — page content
- `Footer` (bottom, optional)

### Routing

- Mounted by the router for public routes.
- Does not require authentication; redirects authenticated users to `/dashboard` only if explicitly configured (out of scope for this feature).

### Responsive Behavior

- ≥1024px: full top header with all navigation links and account actions visible.
- 768–1023px: navigation collapses into a hamburger menu; logo and account actions remain visible.
- <768px: navigation collapses into a single-line menu; hero text reflows; cards stack to a single column.

## AuthLayout

Used for the login and register pages: `/login`, `/register`.

### Composition

- Two-column split at desktop:
  - Left: marketing column (`marketing` prop, see `design-system.md#authlayout`).
  - Right: auth card containing the form (`form` prop).
- Page footer: legal links.

### Routing

- Mounted by the router for auth routes.
- Redirects authenticated users to `/dashboard` to avoid showing the login page to logged-in teachers (defer to existing auth-context behavior).

### Responsive Behavior

- ≥1024px: full two-column split.
- 768–1023px: stacked; marketing above, form below; legal footer remains.
- <768px: marketing column hidden; form takes the full width; legal footer remains.

## DashboardLayout

Used for routes accessible to authenticated users: `/dashboard`, `/explore`, `/saved`, `/creations`, `/courses`, and any future authenticated route.

### Composition

- Left sidebar (fixed width on desktop) — see `design-system.md#sidebar`.
- Top bar (mobile only) with a hamburger trigger for the sidebar.
- Main content region containing the page (`<Outlet />`).
- Optional right rail (future, out of scope for this feature).

### Routing

- Mounted by the router for authenticated routes.
- A `ProtectedRoute` wrapper (already present from the project foundation) MUST guard access and redirect to `/login` when unauthenticated.

### Responsive Behavior

- ≥1024px: sidebar visible; main content occupies the remaining width.
- 768–1023px: sidebar hidden by default; toggled from a hamburger in the top bar; main content uses full width.
- <768px: sidebar hidden by default; toggled as a full-height slide-in from the left; main content uses full width.

## Page Composition Rules

- Pages MUST be composed of design-system primitives from `design-system.md`.
- Pages MUST NOT define their own navigation, header, or footer — those are owned by the layout.
- Pages MAY add page-specific sectioning (e.g., "Explore resources", "Browse by category") using the design-system primitives.

## Responsive Breakpoints

- `sm` — <640px (mobile)
- `md` — 640–767px (large mobile)
- `lg` — 768–1023px (tablet)
- `xl` — ≥1024px (desktop)

The `xl` breakpoint is the primary target for pixel-perfect fidelity; the `lg` and `md`/`sm` breakpoints follow the responsive adaptation rules in `quickstart.md`.
