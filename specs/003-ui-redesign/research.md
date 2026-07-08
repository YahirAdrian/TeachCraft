# Research: UI Redesign

## Overview

This document records the technical decisions made while planning the UI Redesign feature. The specification's Clarifications section captured five upfront decisions; this research validates them against the TeachCraft constitution, the approved technology stack, and current Tailwind 4 capabilities, and records the supporting implementation decisions.

## Decisions Driven by Clarifications

### Decision 1: Use All Three Mockups as the Single Source of Truth

- **Decision**: All three mockups in `@assets/mockup/` (`Home (guest).png`, `home (logged in).png`, `login.png`) are the design source of truth for the desktop redesign. Mobile breakpoints adapt the same design system rather than follow a separate mockup.
- **Rationale**: The user explicitly named these mockups in the feature description. Treating them as authoritative avoids ambiguity and prevents scope creep from a separate mobile design pass. Mobile-first responsive design can be derived from the same components, ensuring visual consistency.
- **Alternatives considered**:
  - Asking the user to provide a mobile mockup: Rejected because the request explicitly says to "create the mobile responsive version once the desktop design is ready" — i.e., mobile is a derived adaptation, not a separate design.
  - Limiting the redesign to only the homepage: Rejected because the feature list also requires Login/Register, Dashboard, and Template Library redesigns.

### Decision 2: Wire the Palette into Tailwind 4 CSS-First Theme Tokens

- **Decision**: The palette colors from `@assets/palette.css` are exposed as Tailwind 4 CSS-first theme variables under the `@theme` directive in the main stylesheet, named `sherwood-green`, `secondary`, and `neon-carrot` with their full 50–950 ramps.
- **Rationale**: Tailwind 4 replaces the JavaScript-based `tailwind.config.js` theme extension with a CSS-first `@theme` directive. This keeps colors, typography, and spacing co-located with the styles and aligns with how Tailwind 4 is documented and supported. The `palette.css` file remains the canonical reference; the Tailwind theme is generated or hand-mirrored from it.
- **Alternatives considered**:
  - Extending `tailwind.config.js` (Tailwind 3 style): Rejected because the user requires Tailwind 4 and Tailwind 4 deprecates the JS config theme in favor of CSS variables.
  - Importing `palette.css` as raw CSS variables only (no Tailwind utilities): Rejected because the team still needs Tailwind utility classes to apply brand colors.

### Decision 3: Pixel-Perfect for Desktop, Responsive Adaptation for Mobile

- **Decision**: Achieve pixel-perfect fidelity to the mockups at desktop widths (≥1024px). Mobile (≤768px) and tablet (≥768px, <1024px) follow a responsive adaptation of the same components, not a pixel-perfect mockup.
- **Rationale**: The mockups are desktop-only and the user explicitly asked to "create the mobile responsive version once the desktop design is ready" — a separate mobile mockup is not in scope. A design-system-driven adaptation preserves the visual identity while accommodating small viewports.
- **Alternatives considered**:
  - Producing separate mobile mockups: Out of scope per the request.
  - Desktop-only with no responsive design: Rejected because the feature requires a "responsive layout."

### Decision 4: Reference All Assets from Their Own Files, Even If Missing

- **Decision**: Every icon, illustration, and brand asset is referenced from a dedicated file inside `@assets/` (or its mirror at `@backend/assets/`). References to assets not yet present in the folder remain in the source; the build does not fail when individual files are missing. Missing files render as broken images or placeholders.
- **Rationale**: This matches the user's explicit instruction. It enables designers to add assets incrementally without blocking development, and it keeps the visual contract intact so screenshots from designers can be matched as files arrive.
- **Alternatives considered**:
  - Failing the build on missing assets: Rejected because the user explicitly forbade it.
  - Inlining assets as data URIs: Rejected because the user requires dedicated files and a separate `assets/` folder structure.

### Decision 5: Mirror the Assets Folder Inside the Backend

- **Decision**: Create a copy of `@assets/` at `@backend/assets/` so backend tooling and Laravel code can reference the same resources.
- **Rationale**: The user requested it explicitly. Mirroring rather than symlinking keeps both copies committable, makes the assets accessible to PHP tooling (e.g., Vite's Laravel plugin, `asset()` helper, and Laravel storage disks), and avoids filesystem-specific dependencies.
- **Alternatives considered**:
  - Symlinking `@assets/` to `@backend/assets/`: Rejected because symlinks can be platform-dependent, may break in CI, and are not committable as plain files.
  - Referencing the frontend `assets/` from the backend via a shared network path: Rejected because it couples deploys and complicates backups.

## Implementation Decisions

### Decision 6: Reinstall Tailwind to v4 (Replacing the v3 Installation)

- **Decision**: Replace the current `tailwindcss@^3.4.19` with `tailwindcss@^4.0.0` and remove the `tailwind.config.js` theme extension in favor of an `@theme` block in `src/index.css`. The `@tailwind base/components/utilities` directives are replaced by the single `@import "tailwindcss";` directive in Tailwind 4.
- **Rationale**: The user explicitly asked to use Tailwind 4 and to reinstall it if the current version is lower. The current `package.json` pins `tailwindcss@^3.4.19`, which is below v4. Tailwind 4 ships with a CSS-first configuration model, an Oxide engine, and improved performance. The migration is required to support the new theme tokens.
- **Alternatives considered**:
  - Staying on Tailwind 3 with a JS config: Rejected by the user's explicit request.
  - Keeping `tailwind.config.js` in addition to `@theme`: Rejected because Tailwind 4 prefers CSS-first; using both is redundant and error-prone.

### Decision 7: Organize the Frontend by Feature with a Shared Design-System Module

- **Decision**: Reorganize (or extend) the frontend under `/frontend/src` to introduce a `design-system/` module containing the brand palette, typography scale, spacing tokens, and primitive components (Button, Input, Card, Pill, Header, Sidebar, Hero, Footer, AuthLayout). Pages compose design-system primitives rather than redefining styles.
- **Rationale**: This satisfies FR-014 (consistent visual design system) and FR-015 (unified component contract). It also makes it easier to support FR-013 (responsive across breakpoints) and to keep the design system DRY across the homepage, dashboard, login, register, and library pages.
- **Alternatives considered**:
  - Inline styles per page: Rejected because it would duplicate work and drift from the mockups.
  - Adopting a third-party UI library (e.g., shadcn/ui, MUI): Rejected because the constitution mandates the approved stack and shadcn/ui would still require Tailwind 4 configuration to match the brand palette.

### Decision 8: Use Vite's Static Asset Pipeline and a Public Folder Fallback

- **Decision**: Brand images and SVGs that ship in `@assets/logo` and `@assets/icons` are imported as ES modules from a frontend-local `src/assets/` copy or referenced from a `public/` directory. Icons used in components (e.g., search, eye, google, microsoft) are placed in `src/assets/icons/` so they can be imported as ES modules; when an icon is not yet present, the import is kept and the component renders a placeholder.
- **Rationale**: Vite supports both `import url from './asset.svg'` (bundled) and `/icons/foo.svg` (public). Keeping a frontend-local copy of the asset paths preserves the user's "every asset is its own file" rule while ensuring the build resolves.
- **Alternatives considered**:
  - Importing directly from `../../assets/icons/foo.svg` (cross-folder): Rejected because Vite works best with imports from within the project; cross-folder imports are fragile and may not be tracked by Vite's graph.
  - Reading the assets folder at runtime: Rejected because Vite produces a static bundle; runtime filesystem access is not the Vite model.

### Decision 9: Use a Shared AuthLayout and a PublicLayout for Split-Screen Auth Pages

- **Decision**: Introduce two top-level layouts: `PublicLayout` (top header for logged-out users) for the homepage, and `AuthLayout` (split-screen marketing + form) for the login and register pages. The dashboard uses its own `DashboardLayout` with a left sidebar and a top bar. All three layouts share the new design-system primitives.
- **Rationale**: The mockups have visually distinct layouts (top header for guest, sidebar for auth, split-screen for login). Encapsulating them in dedicated layout components matches the mockups and supports FR-016 (navigation remains accessible on every page).
- **Alternatives considered**:
  - A single layout with conditional rendering: Rejected because the mockups differ enough that conditional rendering would clutter the layout and complicate responsive behavior.

### Decision 10: Preserve the Existing API and Routing Contracts

- **Decision**: The API client (`/frontend/src/services/api.ts`), the auth context, and React Router routes are not modified in this feature. The redesign operates at the page and component level; existing auth and data flows continue to work.
- **Rationale**: The foundation spec already defined the API contracts. Changing them would expand scope and risk regressions. The redesign should be additive from a user perspective and invisible from an API perspective.
- **Alternatives considered**:
  - Rewriting the API layer: Rejected as out of scope.
  - Replacing React Router with a different router: Rejected because the constitution mandates React Router and the project already uses it.

### Decision 11: Add a Lightweight Visual-Regression / Snapshot Validation Step

- **Decision**: Add a quickstart validation step that captures screenshots of the redesigned pages at desktop, tablet, and mobile breakpoints and compares them against the mockups (or a snapshot baseline). This is documented in `quickstart.md` and uses Vitest + Testing Library plus a manual design review.
- **Rationale**: SC-007 requires "pixel-perfect" fidelity. A repeatable visual check makes that criterion testable rather than subjective. Vitest is already the unit test framework in the foundation; a small screenshot harness can be added with minimal new dependencies.
- **Alternatives considered**:
  - Playwright visual regression: Rejected for this feature to avoid adding a heavy E2E framework; a screenshot harness with Vitest is sufficient for the redesign phase and Playwright can be introduced in a later feature.
  - No automated visual check: Rejected because SC-007 must be verifiable.

## Open Questions Resolved

- **Design source of truth**: All three mockups in `@assets/mockup/`.
- **Color system exposure**: Tailwind 4 CSS-first `@theme` tokens mirroring `@assets/palette.css`.
- **Mobile fidelity target**: Responsive adaptation of the desktop design system, not a separate mockup.
- **Missing asset policy**: References remain in source; build does not fail; missing assets render as broken images or placeholders.
- **Backend assets mirror**: A static copy of `@assets/` is created at `@backend/assets/`.

## Tailwind 4 Specifics Captured

- Tailwind 4 uses `@import "tailwindcss";` instead of the three `@tailwind` directives.
- The `@theme` block declares design tokens that are auto-exposed as CSS variables and Tailwind utilities.
- The Oxide engine and Lightning CSS deliver faster builds; no separate PostCSS config is required beyond `@tailwindcss/postcss` if PostCSS is still in use.
- The frontend's current `postcss.config.js` includes `tailwindcss` and `autoprefixer` plugins; for Tailwind 4 the recommended setup uses `@tailwindcss/vite` directly, so the Vite plugin and PostCSS setup will be adjusted accordingly.

## Assumptions Validated

- The existing frontend dependencies (React 19, Vite 8, TypeScript 6, React Router 7, TanStack Query 5) remain compatible with Tailwind 4 and the new design system.
- The mockups represent a polished, marketing-grade design that can be replicated using only the brand palette and standard web typography.
- The `@backend/assets/` mirror will be a static directory; no Laravel-specific asset pipeline changes are required for this feature. Laravel can serve it as static files if needed in the future.
- The login page's "Continue with Google" and "Continue with Microsoft" buttons are visual placeholders; the OAuth flow itself is implemented in the project foundation and is not modified.
- The "Trusted by thousands of teachers" badge is a static visual element; the underlying metric is out of scope.
