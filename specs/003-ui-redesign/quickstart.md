# Quickstart: UI Redesign

This guide describes how to set up, run, and validate the UI Redesign feature end-to-end. It assumes the Project Foundation has been completed (Laravel backend running and the React frontend building).

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- A working `/frontend` Vite + React + TypeScript project
- The mockups in `@assets/mockup/` and the palette in `@assets/palette.css`
- Git

## 1. Checkout the Feature Branch

```bash
git checkout 003-ui-redesign
```

## 2. Mirror the Assets Folder into the Backend

Per FR-012, a copy of the top-level `@assets/` folder must exist at `@backend/assets/`.

```bash
mkdir -p backend/assets
cp -R assets/. backend/assets/
```

The mirror is a static directory committed alongside the source. Designers repeat this copy whenever new assets are added to `@assets/`.

## 3. Frontend Setup

### Install Dependencies

```bash
cd frontend
npm install
```

If Tailwind CSS in `package.json` is older than v4 (the current baseline is `^3.4.19`), reinstall Tailwind 4:

```bash
npm uninstall tailwindcss
npm install -D tailwindcss@^4.0.0 @tailwindcss/vite
```

### Configure Tailwind 4 CSS-First Theme

Replace the contents of `src/index.css` with:

```css
@import "tailwindcss";

@theme {
  --color-sherwood-green-50: #edfcf5;
  --color-sherwood-green-100: #d4f7e4;
  --color-sherwood-green-200: #aceece;
  --color-sherwood-green-300: #76dfb3;
  --color-sherwood-green-400: #3fc892;
  --color-sherwood-green-500: #1cad79;
  --color-sherwood-green-600: #0f8c62;
  --color-sherwood-green-700: #0c7051;
  --color-sherwood-green-800: #0c5941;
  --color-sherwood-green-900: #0b4937;
  --color-sherwood-green-950: #05291f;

  --color-secondary-50: #f2f8fc;
  --color-secondary-100: #e2eef7;
  --color-secondary-200: #cbe2f2;
  --color-secondary-300: #a8cfe8;
  --color-secondary-400: #7eb5dc;
  --color-secondary-500: #609bd1;
  --color-secondary-600: #4c82c4;
  --color-secondary-700: #4270b3;
  --color-secondary-800: #3b5c92;
  --color-secondary-900: #2b4162;
  --color-secondary-950: #233148;

  --color-neon-carrot-50: #fff8ed;
  --color-neon-carrot-100: #ffefd5;
  --color-neon-carrot-200: #fedcaa;
  --color-neon-carrot-300: #fcc175;
  --color-neon-carrot-400: #fa9f42;
  --color-neon-carrot-500: #f88017;
  --color-neon-carrot-600: #e9640d;
  --color-neon-carrot-700: #c14b0d;
  --color-neon-carrot-800: #993c13;
  --color-neon-carrot-900: #7b3313;
  --color-neon-carrot-950: #431707;
}
```

The legacy `tailwind.config.js` is no longer needed and can be removed (or kept empty). The Vite plugin (`@tailwindcss/vite`) wires Tailwind 4 into the build.

### Configure the Vite Plugin

Update `vite.config.ts` to register the Tailwind 4 Vite plugin:

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

`postcss.config.js` can be simplified (or removed) if no other PostCSS plugins are used.

## 4. Copy Frontend-Local Assets

Create a frontend-local copy of the brand assets so Vite can bundle them:

```bash
mkdir -p src/assets
cp -R ../assets/logo src/assets/
cp -R ../assets/icons src/assets/
cp -R ../assets/backgrounds src/assets/
cp -R ../assets/worksheets src/assets/
```

When new assets are added to `@assets/`, repeat the copy.

## 5. Build the Design-System Primitives

Implement the components described in `contracts/design-system.md` under `src/components/ui/`:

- `Button`, `Input`, `Card`, `Pill`
- `Header`, `Sidebar`, `Hero`, `AuthLayout`
- `Asset` (the missing-asset fallback helper)

Each primitive uses the brand palette tokens (e.g., `bg-sherwood-green-600`, `text-secondary-700`) and follows the responsive rules in `contracts/layouts.md`.

## 6. Mount the Layouts in the Router

Update `src/router/index.tsx` so that:

- Public routes (`/`, `/about`, `/contribute`, `/worksheets`) render under `PublicLayout`.
- Auth routes (`/login`, `/register`) render under `AuthLayout`.
- Authenticated routes (`/dashboard`, `/explore`, `/saved`, `/creations`, `/courses`) render under `DashboardLayout` and remain protected by the existing `ProtectedRoute` wrapper.

## 7. Run the Dev Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## 8. Validate End-to-End

### 8.1 Guest Homepage

1. Open `http://localhost:5173/` while logged out.
2. **Expected outcome**: Header, hero, search input, "Generate with AI" button, and four template cards render per `@assets/mockup/Home (guest).png`. Colors come from the brand palette only.
3. Resize the window to 360px, 768px, and 1280px.
4. **Expected outcome**: The layout reflows without horizontal scrolling or broken alignment.

### 8.2 Login Page

1. Open `http://localhost:5173/login`.
2. **Expected outcome**: Split-screen layout per `@assets/mockup/login.png`. Left column shows the marketing headline, hero image, and trust badge; right column shows the sign-in card with email, password, Remember me, Forgot password?, Sign in, "or continue with" divider, Google and Microsoft buttons, and a "Create one" link.
3. Resize to mobile.
4. **Expected outcome**: Marketing column is hidden; the sign-in card uses the full width.

### 8.3 Dashboard

1. Log in as a teacher (use a seeded account from the project foundation or register a new one).
2. **Expected outcome**: Dashboard renders per `@assets/mockup/home (logged in).png` with the sidebar (Home, Explore, Saved, Creations, My courses), the hero relabeled "Create with AI," the "Browse by category" row, and the "Explore resources" grid.
3. Click a category pill.
4. **Expected outcome**: The pill shows the active state.
5. Resize to mobile.
6. **Expected outcome**: The sidebar collapses into a menu trigger; the content stacks vertically.

### 8.4 Template Library

1. Open `/explore` (or the public library page).
2. **Expected outcome**: A responsive grid of template cards with thumbnails, tags, time, uses, Preview, and Customize actions.
3. Type in the search field and submit.
4. **Expected outcome**: The grid filters to matching templates and shows the result count.
5. Clear the filters to a state with no matches.
6. **Expected outcome**: The empty state appears with a "Clear filters" action.

### 8.5 Missing-Asset Fallback

1. Temporarily move (or rename) one of the imported assets so the file is missing.
2. Reload the page.
3. **Expected outcome**: The build succeeds. The page renders a placeholder where the asset would have appeared. The console may show a 404 for the asset URL; this is expected.

### 8.6 Backend Assets Mirror

1. Confirm the mirror exists:
   ```bash
   ls backend/assets/
   ```
2. **Expected outcome**: `logo/`, `icons/`, `backgrounds/`, `worksheets/`, `palette.css`, and `mockup/` are present.

## 9. Visual-Review Pass

Capture screenshots of the redesigned pages at 360px, 768px, and 1280px and compare them against the mockups. The desktop screenshots at ≥1024px MUST be visually equivalent to the mockups ("pixel-perfect" per SC-007). The tablet and mobile screenshots MUST follow the responsive adaptation rules.

## 10. Run Automated Tests

### Frontend

```bash
npm run test
```

**Expected outcome**: Unit tests for the design-system primitives, the Asset fallback, and any page-level rendering tests pass.

### Linting

```bash
npm run lint
```

**Expected outcome**: Lint passes with no errors.

## 11. Common Issues

- **Tailwind utilities for brand colors are missing**: Confirm `src/index.css` contains the `@theme` block from step 3 and that the file is imported from `src/main.tsx`.
- **Build fails on missing assets**: The redesign does not require this. If the build still fails, the Vite plugin order or `vite.config.ts` may need adjustment.
- **Mockups differ from the rendered page**: Use the dev tools' responsive mode to verify the breakpoint, then recheck the layout's responsive rules in `contracts/layouts.md`.
- **Auth flow regressed**: The redesign does not change the API or the auth context. If login stops working, the regression is in the auth flow, not the redesign, and should be tracked separately.
