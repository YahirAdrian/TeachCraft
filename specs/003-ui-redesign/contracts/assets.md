# Asset Import Contract

This contract enforces FR-011 (every icon and asset is referenced from a dedicated file) and FR-012 (a copy of `@assets/` exists at `@backend/assets/`).

## Frontend Asset Folder

- A frontend-local copy of the project's assets is maintained at `/frontend/src/assets/`. The folder mirrors the top-level structure of `@assets/` (e.g., `logo/`, `icons/`, `backgrounds/`, `worksheets/`).
- The frontend's Vite build is responsible for bundling assets imported from `src/assets/`. Brand images and SVGs are imported as ES modules; paths to `public/` are used only for top-level files like `favicon.svg`.

## Import Rules

- Icons used in components are imported as ES modules from `@/assets/icons/<name>.svg` (or `.png`).
- Brand images (e.g., the TeachCraft logo) are imported from `@/assets/logo/<variant>.{svg,png}`.
- Backgrounds and worksheet thumbnails are imported from `@/assets/backgrounds/...` and `@/assets/worksheets/...`.
- Imports MUST use the `import` statement (or a `new URL(..., import.meta.url)` reference) so Vite tracks them and produces a hashed asset URL.
- Page and component code MUST NOT reference assets via raw public paths (e.g., `/worksheets/foo.png`) unless the asset is genuinely a static file shipped from `public/`.

## Missing-Asset Policy (FR-011)

- A component that imports an asset MUST keep the import even if the file is missing.
- A missing file does NOT fail the build.
- A missing file renders as a broken image or, when wrapped in `<Asset>`, a placeholder element of the same dimensions.
- The `<Asset>` helper component (defined in `src/components/ui/Asset.tsx`) is the single point of contact for rendering an `ImportedAsset` and applies the missing-file fallback.

## Backend Asset Mirror (FR-012)

- A copy of `@assets/` is placed at `/backend/assets/`. The mirror is a static directory checked into version control.
- Laravel can serve the mirror as static files from the `public/` directory if needed; the API does not require it.
- The mirror MUST be kept in sync with the top-level `@assets/` folder by a documented process (manual copy for now; a script can be added in a later feature).
- The mirror MUST NOT be served from the frontend bundle.

## Asset File Naming

- File names use `kebab-case` and a meaningful suffix (e.g., `icon-search.svg`, `logo-color.svg`, `background-hero.png`).
- Each icon has its own file. Icon sets (e.g., a sprite) are NOT used in this feature.
- Each variant of a brand asset has its own file (e.g., `logo-color.svg`, `logo-dark.svg`, `logo-light.svg`).

## Asset Inventory at Planning Time

The following assets are expected to exist in `@assets/` (and their mirror at `@backend/assets/`); the design lists the ones currently present and the ones the design references that may be missing at implementation time.

### Present in `@assets/` (verified)

- `palette.css` — the brand color palette.
- `logo/logo-color.svg`, `logo/logo-dark.svg`, `logo/logo-light.svg` and 512px PNG variants.
- `mockup/Home (guest).png`, `mockup/home (logged in).png`, `mockup/login.png`.

### Referenced by the design (may be missing)

- `icons/icon-search.svg` — magnifier icon for the search input.
- `icons/icon-eye.svg` — show/hide password icon.
- `icons/icon-mail.svg` — email input prefix.
- `icons/icon-lock.svg` — password input prefix.
- `icons/icon-sparkles.svg` — AI call-to-action icon.
- `icons/icon-home.svg`, `icon-explore.svg`, `icon-saved.svg`, `icon-creations.svg`, `icon-courses.svg` — sidebar navigation icons.
- `icons/icon-bookmark.svg` — bookmark icon for cards.
- `icons/icon-clock.svg` — time meta on cards.
- `icons/icon-users.svg` — uses meta on cards.
- `icons/icon-google.svg`, `icon-microsoft.svg` — social sign-in provider icons.
- `icons/icon-shield.svg` — trust badge icon.
- `icons/icon-pencil.svg`, `icon-check.svg`, `icon-x.svg`, `icon-menu.svg`, `icon-chevron-right.svg` — utility icons used in headers, cards, and pills.
- `backgrounds/hero.png` — hero background image.
- `backgrounds/auth.png` — auth page background image.
- `worksheets/sample-1.png`, `sample-2.png`, `sample-3.png` — sample worksheet thumbnails.

### Implementation Behavior

- Designers add files to `@assets/` and run the mirror copy step; the frontend rebuild picks them up.
- If a file is missing, the `<Asset>` helper renders a placeholder of the expected dimensions with the file name printed in development mode for easy debugging.
