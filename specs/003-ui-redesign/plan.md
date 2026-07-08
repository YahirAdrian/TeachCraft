# Implementation Plan: UI Redesign

**Branch**: `003-ui-redesign` | **Date**: 2026-07-08 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/003-ui-redesign/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Rebuild the TeachCraft frontend's visual layer on top of Tailwind CSS v4 and the brand palette defined in `@assets/palette.css`, using the three mockups in `@assets/mockup/` as the design source of truth. The redesign introduces a shared design-system module (buttons, inputs, cards, pills, headers, sidebar, hero, auth layout), three top-level layouts (PublicLayout, AuthLayout, DashboardLayout), a responsive adaptation for mobile and tablet, and a mirrored copy of the assets folder at `@backend/assets/`. The API, the auth context, and the existing routes remain unchanged; this is a presentation-layer refactor that delivers pixel-perfect fidelity at desktop widths and a responsive adaptation at smaller widths.

## Technical Context

**Language/Version**: TypeScript 5.x / 6.x (React 19.x) for the frontend; no backend changes in this feature.

**Primary Dependencies**:
- Frontend: React 19, TypeScript, Vite 8, React Router 7, TanStack Query 5, Axios 1.x.
- **Tailwind CSS v4** (replaces the current `tailwindcss@^3.4.19`) using the `@tailwindcss/vite` plugin and the CSS-first `@theme` directive.
- New: `@tailwindcss/vite` dev dependency; design-system module under `src/components/ui/`; `Asset` helper for the missing-asset fallback; static copy of `@assets/` at `/frontend/src/assets/`.

**Storage**: No new storage. The assets folder is mirrored into the backend (`/backend/assets/`) as a static directory but is not part of the database.

**Testing**: Vitest for frontend unit tests; a Vitest-based screenshot harness is documented in `quickstart.md` for the visual-review pass. No new test frameworks are introduced.

**Target Platform**: Modern web browsers (Chrome, Firefox, Safari, Edge) at desktop (≥1024px), tablet (768–1023px), and mobile (<768px) widths.

**Project Type**: Web application with separate backend (Laravel) and SPA frontend (React + Vite). This feature touches only the frontend's presentation layer.

**Performance Goals**:
- Redesigned pages render in under 2 seconds on a standard broadband connection (SC-002).
- No new heavy client-side dependencies are introduced; the Vite + Tailwind 4 build must remain fast.
- No regression in the existing Lighthouse or bundle size targets from the project foundation.

**Constraints**:
- Only the approved technology stack from the TeachCraft Constitution may be used.
- Brand colors MUST be sourced from `@assets/palette.css`; no off-palette hex values are introduced (SC-004).
- Every icon and asset is referenced from a dedicated file; missing files MUST NOT break the build (FR-011).
- The assets folder is mirrored into `/backend/assets/` (FR-012).
- The API and the auth context are not modified.
- Pixel-perfect fidelity is required only at desktop widths; mobile is a responsive adaptation of the same design system.

**Scale/Scope**: The redesign touches five pages (Homepage, Login, Register, Dashboard, Template Library), three layouts (PublicLayout, AuthLayout, DashboardLayout), and a design-system module of roughly 8–10 primitive components. The existing routing, API client, and auth flow are reused.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Gates are determined by `.specify/memory/constitution.md` (the TeachCraft Constitution). Plans MUST verify alignment with Tech Standards, Security Requirements, Performance and Scalability, Code Standards, and Testing Policy before implementation begins.

### Tech Standards

- **Approved stack**: React, TypeScript, Tailwind CSS, React Query, React Router, Laravel, MySQL. All are part of the approved stack. The frontend moves from Tailwind v3 to Tailwind v4, but Tailwind CSS is itself an approved dependency — the upgrade is a version change, not a new technology.
- **Framework usage**: Frontend continues to use functional React components and hooks. The design-system module is composed of functional components; class components are NOT introduced.
- **Architecture**: `/backend` and `/frontend` separation is preserved. A new `/backend/assets/` directory is added as a static mirror of `/assets/`; it is not part of the Laravel application bundle unless explicitly served.
- **Versioning and dependency management**: Tailwind 4 is added as a dev dependency; `package.json` and `package-lock.json` are updated. No new runtime language or framework is introduced.
- **Development environment expectations**: Each service continues to run locally via documented steps. The `quickstart.md` describes the Tailwind 4 setup and the asset mirror step.

### Security Requirements

- **Authentication and Authorization Principles**: The redesign does not modify the existing auth flow. Login and register pages continue to use the existing auth endpoints. The `<AuthLayout>` is purely visual; the form submission and validation behavior are unchanged.
- **Data Protection Requirements**: No new client-server communications are introduced. The redesign does not log PII or expose secrets.
- **File Upload Security**: Out of scope for this feature. The redesign does not add or modify file upload flows.
- **AI Data Handling Rules**: Out of scope.
- **Sensitive Information Management**: No secrets are introduced into the frontend bundle. The new `<Asset>` helper does not log asset paths in production.
- **Secure Coding Practices**: All user input is still validated by the existing form requests on the backend. The new design-system primitives escape user content by default (React's default escaping) and do not disable Blade or React escaping.
- **Security headers**: Production security headers are unchanged. The redesign does not affect them.

### Performance and Scalability

- **Performance Expectations**: The redesign does not introduce long-running synchronous work. Pages remain under the 2-second load target.
- **Response Time Considerations**: No API changes; no new backend endpoints.
- **Background Processing Requirements**: None.
- **Queue Usage**: None.
- **Scalability Principles**: The redesign is stateless and remains compatible with horizontal scaling.
- **Resource Optimization**: The Tailwind 4 CSS-first theme keeps the generated stylesheet small by emitting only used utility classes. Vite's asset pipeline keeps the bundle lean.

### Code Standards

- **Code Organization Rules**: Frontend code is organized by feature under `/frontend/src` (`components/ui`, `components/layout`, `pages`, `services`, `hooks`, `contexts`, `router`, `types`, `assets`).
- **Naming Conventions**: React components use `PascalCase` (e.g., `Button`, `Header`, `Sidebar`, `Hero`, `AuthLayout`, `PublicLayout`, `DashboardLayout`, `Asset`). Hooks start with `use`. Files and directories use `kebab-case` for routes and folders; components use `PascalCase.tsx`.
- **Documentation Requirements**: Public design-system primitives include JSDoc comments describing the props, variants, and accessibility expectations, matching the contracts in `contracts/design-system.md`.
- **Clean Code Principles**: The design-system primitives are small, single-responsibility, and avoid duplication across pages.
- **Maintainability Expectations**: The `@theme` block is the single source of truth for brand colors. Adding a new color requires only updating the palette CSS and the `@theme` block.
- **Avoided Practices**: No business logic is added to the new components; they are pure presentation.

### Accomplishments and Governance

- **Project Decision-Making Principles**: The decision to upgrade Tailwind to v4 is documented in `research.md` and aligns with the user's explicit request. No ADR is required because Tailwind is already an approved technology.
- **Documentation as Source of Truth**: The spec, plan, research, data model, contracts, and quickstart are all checked into `/specs/003-ui-redesign/`. They are the source of truth for this feature.
- **Change Management**: No breaking API changes. The new design-system primitives are additive.
- **Architectural Consistency**: The new components conform to the existing architecture.
- **Feature Approval Criteria**: This feature has an approved spec with five user stories (P1×4, P2×1), all marked as independently testable.
- **Compliance and Traceability**: Each functional requirement is traceable to an acceptance scenario in the spec and a validation step in `quickstart.md`.

### Testing Policy

- **Required Testing Levels**: Unit tests cover the design-system primitives and the `Asset` fallback helper. Integration tests are not required for the redesign (the existing auth and API integration tests cover backend behavior). End-to-end visual validation is performed via a Vitest-based screenshot harness and a manual design review.
- **Minimum Quality Standards**: All redesigned components MUST have at least one Vitest snapshot or render test. The existing 80% backend coverage target is unaffected.
- **CI/CD Validation Requirements**: Linting (`oxlint`) and unit tests (`vitest run`) continue to run on every pull request.
- **Regression Prevention**: The visual-review pass at desktop, tablet, and mobile widths is the primary regression check for the redesign.

**Gate Result (Pre-Research)**: PASS. The Tailwind 4 upgrade, the design-system module, and the asset mirror are all consistent with the constitution.

### Post-Design Re-evaluation

- **Tech Standards**: PASS. No new languages, frameworks, or databases introduced.
- **Security Requirements**: PASS. No new attack surface; the missing-asset fallback does not log secrets or PII.
- **Performance and Scalability**: PASS. The Tailwind 4 CSS-first theme is leaner than the Tailwind 3 JS config; no new heavy client-side dependencies.
- **Code Standards**: PASS. The design-system primitives follow the existing naming and organization conventions.
- **Testing Policy**: PASS. Vitest unit tests cover the new components; the visual-review pass is documented in `quickstart.md`.

**Gate Result (Post-Design)**: PASS. No constitution violations identified.

## Project Structure

### Documentation (this feature)

```text
specs/003-ui-redesign/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   ├── README.md
│   ├── design-system.md
│   ├── layouts.md
│   └── assets.md
├── checklists/
│   └── requirements.md  # Quality validation from /speckit.specify
├── spec.md              # Feature specification
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

The repository already contains a Laravel project under `/backend` and a Vite + React + TypeScript project under `/frontend`. The UI Redesign extends the existing frontend structure and adds a static mirror of the assets folder under `/backend/`.

```text
backend/
├── app/                       # Unchanged
├── bootstrap/                 # Unchanged
├── config/                    # Unchanged
├── database/                  # Unchanged
├── public/                    # Unchanged
├── resources/                 # Unchanged
├── routes/                    # Unchanged
├── storage/                   # Unchanged
├── tests/                     # Unchanged
├── assets/                    # NEW: static mirror of ../assets/
│   ├── logo/                  # Copied from ../assets/logo/
│   ├── icons/                 # Copied from ../assets/icons/
│   ├── backgrounds/           # Copied from ../assets/backgrounds/
│   ├── worksheets/            # Copied from ../assets/worksheets/
│   ├── mockup/                # Copied from ../assets/mockup/
│   └── palette.css            # Copied from ../assets/palette.css
├── composer.json              # Unchanged
└── package.json               # Unchanged

frontend/
├── public/                    # Unchanged (favicon.svg)
├── src/
│   ├── assets/                # NEW: frontend-local copy of ../assets/
│   │   ├── logo/
│   │   ├── icons/
│   │   ├── backgrounds/
│   │   └── worksheets/
│   ├── components/
│   │   ├── ui/                # NEW: design-system primitives
│   │   │   ├── Asset.tsx              # missing-asset fallback helper
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Pill.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── TrustBadge.tsx
│   │   │   └── SocialButton.tsx
│   │   └── layout/            # EXTENDED: new layouts
│   │       ├── PublicLayout.tsx       # NEW: top header for logged-out users
│   │       ├── AuthLayout.tsx         # NEW: split-screen login/register
│   │       ├── DashboardLayout.tsx    # NEW: sidebar + content for authenticated users
│   │       ├── Header.tsx             # EXTENDED to match mockup
│   │       ├── Sidebar.tsx            # NEW: dashboard sidebar
│   │       └── Footer.tsx             # EXTENDED for legal links
│   ├── pages/
│   │   ├── HomePage.tsx               # REDESIGNED: guest homepage
│   │   ├── LoginPage.tsx              # REDESIGNED: split-screen login
│   │   ├── RegisterPage.tsx           # REDESIGNED: split-screen register
│   │   ├── DashboardPage.tsx          # REDESIGNED: hero + category pills + grid
│   │   ├── ExplorePage.tsx            # REDESIGNED: template library
│   │   ├── UsersPage.tsx              # Unchanged (admin-only, out of scope)
│   │   └── ...
│   ├── services/              # Unchanged (API client, auth)
│   ├── hooks/                 # Unchanged
│   ├── contexts/              # Unchanged (AuthContext)
│   ├── router/
│   │   └── index.tsx          # EXTENDED to mount new layouts
│   ├── types/                 # EXTENDED with design-system prop types
│   ├── App.tsx                # Unchanged
│   ├── main.tsx               # Unchanged
│   └── index.css              # REWRITTEN with Tailwind 4 @theme block
├── tests/
│   ├── unit/                  # EXTENDED with design-system tests
│   └── e2e/                   # Unchanged
├── package.json               # UPDATED: tailwindcss@^4.0.0, @tailwindcss/vite
├── tailwind.config.js         # REMOVED (Tailwind 4 uses CSS-first config)
├── postcss.config.js          # SIMPLIFIED (no longer needs tailwindcss plugin)
├── vite.config.ts             # UPDATED to include @tailwindcss/vite plugin
├── tsconfig.app.json          # Unchanged
├── tsconfig.json              # Unchanged
├── tsconfig.node.json         # Unchanged
└── .oxlintrc.json             # Unchanged

assets/                        # Unchanged top-level design assets
├── logo/
├── icons/
├── backgrounds/
├── worksheets/
├── mockup/
└── palette.css
```

**Structure Decision**: Extend the existing `/frontend` and `/backend` projects. Add a `/frontend/src/assets/` folder as the Vite-bundleable copy of brand assets, and a `/backend/assets/` folder as the static mirror required by FR-012. Introduce a `src/components/ui/` design-system module and a `src/components/layout/` module with the three new layouts. No new project roots are created.

## Implementation Order

1. **Asset mirror and palette wiring**
   - Mirror `@assets/` into `/backend/assets/` (FR-012).
   - Mirror the same files into `/frontend/src/assets/` so Vite can bundle them.
   - Document the mirror process in `quickstart.md` (already done).

2. **Tailwind 4 upgrade**
   - Remove `tailwindcss@^3.4.19` from `devDependencies`.
   - Add `tailwindcss@^4.0.0` and `@tailwindcss/vite` to `devDependencies`.
   - Remove `tailwind.config.js` (no longer needed for Tailwind 4 CSS-first).
   - Update `vite.config.ts` to register `@tailwindcss/vite`.
   - Simplify `postcss.config.js` if no other PostCSS plugins are in use.
   - Rewrite `src/index.css` with `@import "tailwindcss";` and the `@theme` block from `quickstart.md` step 3 (FR-001, FR-002).

3. **Design-system primitives**
   - Implement `Asset.tsx` (missing-asset fallback helper per FR-011).
   - Implement `Button.tsx`, `Input.tsx`, `Card.tsx`, `Pill.tsx`, `Hero.tsx`, `TrustBadge.tsx`, `SocialButton.tsx` per `contracts/design-system.md`.
   - Add Vitest unit tests for each primitive.
   - Add JSDoc to each primitive matching the contract.

4. **Layouts**
   - Implement `PublicLayout.tsx` (top header for logged-out users) per `contracts/layouts.md#publiclayout` and the guest mockup.
   - Implement `AuthLayout.tsx` (split-screen login/register) per `contracts/layouts.md#authlayout` and the login mockup.
   - Implement `DashboardLayout.tsx` (sidebar + content for authenticated users) per `contracts/layouts.md#dashboardlayout` and the logged-in mockup.
   - Update `Header.tsx` and `Footer.tsx` to match the new design.

5. **Pages**
   - Redesign `HomePage.tsx` for logged-out users: header, hero, search, AI call-to-action, "Explore resources" grid.
   - Redesign `LoginPage.tsx` and `RegisterPage.tsx` using `AuthLayout` and the new form primitives.
   - Redesign `DashboardPage.tsx`: sidebar, hero relabeled "Create with AI," "Browse by category" pills, "Explore resources" grid, user profile footer.
   - Redesign `ExplorePage.tsx` (template library) with the search field, category filter, responsive grid, and empty state.

6. **Routing**
   - Update `src/router/index.tsx` to mount `PublicLayout`, `AuthLayout`, and `DashboardLayout` at the correct route groups.
   - Confirm the existing `ProtectedRoute` wrapper still guards authenticated routes.

7. **Responsive adaptation**
   - Apply Tailwind responsive utilities (`sm:`, `md:`, `lg:`, `xl:`) to every redesigned component.
   - Verify the breakpoint behavior at 360px, 768px, and 1280px per `quickstart.md` step 8.
   - Adjust the sidebar to collapse into a hamburger menu on mobile.

8. **Visual-review pass**
   - Capture screenshots at desktop, tablet, and mobile widths.
   - Compare against the mockups for pixel-perfect fidelity at desktop.
   - Iterate on spacing, typography, and color until the design matches.

9. **Tests, lint, and finalization**
   - Add Vitest unit tests for the design-system primitives and the `Asset` fallback.
   - Add a Vitest-based screenshot harness for the redesigned pages.
   - Run `npm run lint` and `npm run test`; fix any failures.
   - Update `frontend/README.md` and any relevant `/docs/` files with the new design system and the Tailwind 4 setup.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| _None_    | _N/A_      | _N/A_                                |

The UI Redesign introduces no constitution violations. The Tailwind 4 upgrade is a version change of an approved dependency; the design-system module and the asset mirror are both consistent with the constitution's tech standards, code standards, and security rules.
