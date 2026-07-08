# Feature Specification: UI Redesign

**Feature Branch**: `003-ui-redesign`

**Created**: 2026-07-08

**Status**: Draft

**Input**: User description: "Redesign the UI of the frontend application. All assets are located in the @assets/ folder. Create the color palette using @assets/palette.css as reference, using Tailwind 4, reinstall Tailwind if the current version is lower. Use the mockups located at @assets/mockup/ to redesign the frontend with a pixel-perfect precision. Create the mobile responsive version once the desktop design is ready. - New color palette - New navigation - Responsive layout - Hero section - Cards redesign - Login/Register redesign - Dashboard redesign - Template library redesign. Every icon or asset should be included from a separate file. If the file is not available in the assets folder, include its import or link anyways even if it is not showing. Create a copy of the @assets/ folder into the @backend/ folder so it is easy to access to the resources."

## Clarifications

### Session 2026-07-08

- **Q**: Which mockups define the target visual design? → **A**: All three mockups in `@assets/mockup/` (`Home (guest).png`, `home (logged in).png`, `login.png`) are the design source of truth.
- **Q**: How should the new design system be exposed to the application? → **A**: The palette colors from `@assets/palette.css` are wired into Tailwind 4 CSS-first theme tokens (e.g., `--color-sherwood-green-*`, `--color-secondary-*`, `--color-neon-carrot-*`) and used directly in utility classes.
- **Q**: What level of pixel fidelity is required? → **A**: Pixel-perfect for desktop (≥1024px) using the provided mockups; mobile (≤768px) follows a responsive adaptation of the same design system, not a separate mockup.
- **Q**: How should assets not yet present in `@assets/` be handled? → **A**: Always import/reference the asset from its expected file path even if the file is not yet present; missing files render as broken images but do not break the build.
- **Q**: Should the assets folder be mirrored inside the backend? → **A**: Yes, create a copy of `@assets/` at `@backend/assets/` so backend tooling and Laravel can reference the same files.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visitor Experiences Branded Homepage (Priority: P1)

A visitor lands on the TeachCraft homepage for the first time. They see a branded header with the TeachCraft logo, a top navigation with public links (Worksheets, Contribute, About) and account actions (Login, Sign in), a hero section promoting AI-powered worksheet creation with a search bar and a "Generate with AI" call-to-action, and a content grid showcasing featured templates under "Explore resources."

**Why this priority**: The guest homepage is the public storefront for the platform. It establishes the brand, communicates the value proposition, and funnels visitors toward sign-up and discovery. Without it, the platform cannot attract or convert new teachers.

**Independent Test**: Load the homepage as a logged-out user. Verify the header, hero, search field, AI call-to-action, and resource cards all render per the `Home (guest).png` mockup. Verify the design works at desktop, tablet, and mobile widths.

**Acceptance Scenarios**:

1. **Given** a logged-out visitor opens the homepage, **When** the page loads, **Then** they see the TeachCraft logo, the public navigation, Login, and Sign in in the header, a hero with the headline "Create personalized English worksheets in seconds," a search input, a primary "Generate with AI" button, and at least four template cards under "Explore resources."
2. **Given** a visitor is on the homepage, **When** they type a query into the search bar, **Then** the input accepts the text and the search button is enabled.
3. **Given** a visitor resizes the window, **When** the viewport becomes narrower than the desktop breakpoint, **Then** the navigation collapses appropriately, the hero text reflows, and the resource grid reduces to a single column on mobile widths.
4. **Given** a visitor views any card, **When** the card renders, **Then** it shows a thumbnail, category and level tags, a title, a short description, and "Preview" and "Customize" actions.

---

### User Story 2 - Authenticated User Has a Personalized Dashboard (Priority: P1)

A logged-in teacher opens their dashboard. They see a left-hand navigation (Home, Explore, Saved, Creations, My courses), a personalized hero that mirrors the public hero with the action relabeled "Create with AI," a "Browse by category" row of pill-shaped filters (Speaking, Grammar, Vocabulary, Reading, Listening, Games, Icebreakers, Flashcards, Quizzes), and a "View all" link, followed by an "Explore resources" section of template cards (with bookmark, uses, time, Preview, Customize), and a profile footer with their name and role.

**Why this priority**: The dashboard is the recurring entry point for active teachers. It must reinforce the visual identity, surface saved work and categories, and provide quick actions. Skipping it undermines retention.

**Independent Test**: Log in as a teacher and land on the dashboard. Verify the sidebar navigation, hero, category pills, resource grid, and user footer render per the `home (logged in).png` mockup at desktop, tablet, and mobile widths.

**Acceptance Scenarios**:

1. **Given** an authenticated teacher visits the dashboard, **When** the page loads, **Then** they see a left sidebar with Home, Explore, Saved, Creations, and My courses, a hero with "Create with AI," a "Browse by category" row, and an "Explore resources" section with at least four template cards.
2. **Given** a teacher clicks a category pill, **When** the pill is selected, **Then** the pill shows a selected visual state and the resource grid can be filtered to that category.
3. **Given** a teacher hovers a card, **When** the card receives hover/focus, **Then** Preview and Customize buttons remain accessible and the card shows a subtle elevation or highlight.
4. **Given** a teacher is on a mobile width, **When** the dashboard loads, **Then** the sidebar collapses into a menu accessible from the header and the content stacks vertically.

---

### User Story 3 - Teacher Signs In or Creates an Account (Priority: P1)

A teacher arrives at the login page. They see a split-screen design: the left side contains the marketing pitch ("Create personalized English worksheets with AI") with a hero image and a "Trusted by thousands of teachers" trust badge, and the right side contains a sign-in card with "Welcome back!", email and password inputs, a "Remember me" checkbox, a "Forgot password?" link, a primary "Sign in" button, "or continue with" divider, social sign-in options (Google, Microsoft), a "Don't have an account? Create one" link, and footer legal links (Terms of Service, Privacy Policy, Contact Us).

**Why this priority**: Authentication is the gateway to the product. A clear, trustworthy sign-in/sign-up experience is required to convert visitors into users and to support the platform's security model.

**Independent Test**: Visit the login page. Verify the split layout, marketing content, sign-in card, social sign-in buttons, and footer render per the `login.png` mockup. Verify the layout collapses to a single column on mobile widths.

**Acceptance Scenarios**:

1. **Given** a visitor opens the login page, **When** the page loads, **Then** they see a left column with the marketing headline, supporting copy, hero image of worksheet samples, and a trust badge, and a right column with a "Welcome back!" sign-in card.
2. **Given** a visitor enters an invalid email format, **When** the form is submitted, **Then** they see a clear, user-friendly validation message near the email field.
3. **Given** a visitor clicks "Continue with Google" or "Continue with Microsoft", **When** the button is clicked, **Then** the OAuth flow is initiated.
4. **Given** a visitor is on a mobile width, **When** the page loads, **Then** the marketing column is hidden or collapsed and the sign-in card takes the full width while remaining readable.
5. **Given** a visitor has no account, **When** they click "Create one", **Then** they are taken to a registration page that follows the same visual language.

---

### User Story 4 - Teachers Browse and Filter the Template Library (Priority: P2)

A teacher browses the template library. They see a header with the search field and category filter, a responsive grid of template cards, a "View all templates" link to expand the catalog, and clear empty states when no results match.

**Why this priority**: The template library is the primary discovery surface for content. A well-designed library helps teachers find suitable worksheets quickly and increases engagement.

**Independent Test**: Open the template library page. Verify the search, category filter, grid of cards, "View all templates" link, and empty state render per the design system.

**Acceptance Scenarios**:

1. **Given** a teacher is on the library page, **When** the page loads, **Then** they see a responsive grid of template cards with thumbnail, title, level tag, category, time, uses, and Preview/Customize actions.
2. **Given** a teacher types in the search field, **When** they submit, **Then** the grid filters to matching templates and shows the current result count.
3. **Given** no templates match the active filters, **When** the grid renders, **Then** an empty state with a helpful message and a "Clear filters" action is shown.

---

### User Story 5 - Design System, Assets, and Responsive Foundations (Priority: P1)

Developers extend the platform with new screens, components, and assets using a shared design system. The Tailwind 4 theme exposes the project's brand colors (sherwood-green, secondary blue, neon-carrot accent) and consistent typography, spacing, and radii. All icons, illustrations, and brand assets are imported from `@assets/` (and a mirrored copy at `@backend/assets/`) and referenced from their own files; missing files still resolve as imports.

**Why this priority**: A consistent design system is the foundation of every other user story. Without it, redesign work cannot be reproduced, scaled, or maintained.

**Independent Test**: Verify that the Tailwind 4 configuration exposes the palette tokens, that a brand color is applied to a sample component, that the new navigation/header/footer render on every page, and that a representative page is responsive at desktop, tablet, and mobile widths.

**Acceptance Scenarios**:

1. **Given** the Tailwind 4 theme is configured, **When** a developer uses a brand color utility, **Then** the corresponding palette token from `@assets/palette.css` is applied.
2. **Given** a page references an icon or asset, **When** the page is built, **Then** the asset is imported from its dedicated file path; if the file is missing, the build does not fail and the reference remains in the source.
3. **Given** a page is rendered at desktop, tablet, and mobile widths, **When** the viewport changes, **Then** the layout adapts without horizontal scrolling, broken alignment, or unreadable text.
4. **Given** the assets folder exists, **When** the repository is set up, **Then** a copy of the assets folder is also present at `@backend/assets/` for backend access.

---

### Edge Cases

- What happens if an asset referenced in the design is not yet present in the assets folder?
  The reference (import or URL) is kept in the source; the page continues to build and renders a broken-image or placeholder where the asset is missing. Designers/devs can drop the file into the assets folder to repair the rendering.
- What happens if a user has JavaScript disabled?
  Core navigation and content remain accessible; progressive enhancement applies for interactive widgets.
- How does the system behave on very small viewports (<360px wide)?
  Typography scales down and the navigation becomes a single-line menu; primary CTAs remain reachable.
- How does the system handle long template titles or descriptions in cards?
  Titles truncate to two lines and descriptions truncate to three lines with an ellipsis to keep card heights consistent.
- What if a user is logged out and tries to access the dashboard directly?
  The dashboard route redirects to the login page; the login page is rendered with the new design.
- What if the AI call-to-action is clicked while the user is logged out?
  The user is prompted to sign in or sign up before continuing.
- What if a color or asset is added to the palette later?
  The Tailwind 4 theme tokens are the single source of truth; adding a new token in the palette CSS is automatically available across the design system.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The frontend MUST adopt the brand color palette defined in `@assets/palette.css` (sherwood-green primary, secondary blue, neon-carrot accent) as the basis for all new UI work.
- **FR-002**: The frontend MUST use Tailwind CSS v4 (reinstalled if the current version is lower than v4) and MUST configure the palette tokens as Tailwind 4 CSS-first theme variables.
- **FR-003**: The frontend MUST implement a top header containing the TeachCraft logo, primary navigation links (Worksheets, Contribute, About), and account actions (Login, Sign in) for logged-out users.
- **FR-004**: The frontend MUST implement a left sidebar navigation for authenticated users containing Home, Explore, Saved, Creations, and My courses, with a profile footer showing the user's name and role.
- **FR-005**: The homepage (guest) MUST contain a hero section with the headline "Create personalized English worksheets in seconds," a supporting subline, a search input, and a primary "Generate with AI" button.
- **FR-006**: The homepage MUST show an "Explore resources" section with a responsive grid of template cards. Each card MUST display a thumbnail, category and level tags, title, short description, and Preview and Customize actions.
- **FR-007**: The dashboard (logged-in) MUST contain a hero section (relabeled to "Create with AI"), a "Browse by category" row of category pills (Speaking, Grammar, Vocabulary, Reading, Listening, Games, Icebreakers, Flashcards, Quizzes) with a "View all" link, and an "Explore resources" section.
- **FR-008**: The login page MUST use a split-screen layout: a left marketing column with the headline "Create personalized English worksheets with AI," supporting copy, hero image, and a "Trusted by thousands of teachers" trust badge, and a right column with a sign-in card containing "Welcome back!", email and password inputs, Remember me, Forgot password?, primary Sign in button, an "or continue with" divider, Google and Microsoft sign-in buttons, a "Don't have an account? Create one" link, and a footer with Terms of Service, Privacy Policy, and Contact Us links.
- **FR-009**: The registration page MUST follow the same visual language as the login page, mirroring the split layout and the new color palette.
- **FR-010**: The template library page MUST provide a search field, a category filter, a responsive grid of template cards, a "View all templates" link, and a clear empty state.
- **FR-011**: All icons, illustrations, and brand assets MUST be referenced from dedicated files inside `@assets/` (or `@backend/assets/`). References to assets that are not yet present in the folder MUST remain in the source; missing assets MUST NOT break the build.
- **FR-012**: A copy of the `@assets/` folder MUST be created at `@backend/assets/` so backend tooling and Laravel code can access the same resources.
- **FR-013**: Every redesigned page MUST be responsive across desktop (≥1024px), tablet (≥768px), and mobile (<768px) breakpoints without horizontal scrolling, broken alignment, or unreadable text.
- **FR-014**: The frontend MUST preserve a consistent visual design system across all pages (typography, spacing, radii, elevation, focus states).
- **FR-015**: Cards, buttons, and form controls MUST follow a unified component contract (see `contracts/`) so they can be reused across pages.
- **FR-016**: Navigation MUST remain accessible on every page; logged-out users see the public header, logged-in users see the sidebar, and both layouts collapse appropriately on mobile.

### Key Entities *(include if feature involves data)*

- **TemplateCard**: Visual representation of a worksheet template in the library. Attributes: thumbnail image, title, short description, category (e.g., Speaking, Grammar), level (A1–C2), time estimate (minutes), uses count, bookmark state, and the two actions Preview and Customize.
- **CategoryPill**: Filter chip representing a worksheet category. Attributes: label, icon, active state.
- **NavigationItem**: Entry in the top header or sidebar. Attributes: label, icon, destination route, visibility (public or authenticated).
- **PaletteToken**: A named color variable from `@assets/palette.css` exposed through the Tailwind 4 theme. Attributes: name (e.g., `sherwood-green-500`), hex value, intended usage (primary, secondary, accent).
- **UserProfileFooter**: Footer of the authenticated sidebar showing the user's name and role. Attributes: name, role label, avatar (if available).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can identify the platform's purpose and the primary call-to-action within 5 seconds of landing on the homepage.
- **SC-002**: The guest homepage, dashboard, login, and template library pages each render within 2 seconds on a standard broadband connection at desktop widths.
- **SC-003**: All redesigned pages render without horizontal scrolling or unreadable text at 360px, 768px, and 1280px viewport widths.
- **SC-004**: 100% of color usage in the redesigned UI is sourced from the `@assets/palette.css` palette tokens; no hard-coded hex values are introduced outside the palette file.
- **SC-005**: All icons and assets are referenced from dedicated files inside `@assets/` (with a mirror at `@backend/assets/`); the build completes successfully even when individual asset files are missing.
- **SC-006**: The Tailwind 4 theme exposes the brand palette (sherwood-green, secondary blue, neon-carrot accent) as theme variables usable in utility classes.
- **SC-007**: Visual fidelity of the desktop homepage, dashboard, and login pages matches the provided mockups at desktop widths to a "pixel-perfect" standard as judged by a design review.
- **SC-008**: A teacher can locate a template in the library, view its details, and trigger a Preview or Customize action within 3 clicks from the homepage.
- **SC-009**: Authenticated users reach the dashboard from login in under 5 seconds, and the dashboard renders with the sidebar, hero, category pills, and resource grid per the mockup.
- **SC-010**: The new design system components (buttons, cards, inputs, navigation, pills) are reusable across at least 80% of the pages touched by this redesign.

## Assumptions

- The existing React + Vite + TypeScript frontend at `/frontend` remains the application shell; this feature rebuilds its visual layer, not its build tooling stack.
- Tailwind CSS will be upgraded to v4 (or installed fresh) and configured with the project palette as CSS-first theme variables.
- The frontend already has a routing layer and an auth context; the redesign will reuse them, not replace them.
- The mockups in `@assets/mockup/` are the design source of truth for desktop. Mobile breakpoints will adapt the same design system rather than follow a separate mockup.
- The assets folder structure will remain compatible with how the frontend imports images and icons (Vite static asset imports or `public/` references).
- A copy of `@assets/` will be placed at `@backend/assets/` as a static resource directory for backend tooling; it is not part of the Laravel public bundle unless explicitly served.
- The OAuth providers (Google, Microsoft) and the login API already exist from the project foundation; this feature only updates their visual presentation.
- Brand color usage is limited to the palette tokens defined in `@assets/palette.css`; ad-hoc hex values are not introduced.

## Constraints

- Only the approved technology stack defined in the TeachCraft Constitution may be used (React, TypeScript, Tailwind CSS, React Query, React Router, Laravel, MySQL).
- Frontend code MUST use functional React components and hooks; class components MUST NOT be introduced.
- API authentication and routing established in the project foundation MUST be preserved; this feature only modifies presentation.
- All configuration MUST remain environment-driven; no production values in source code.
- Visual design MUST align with the brand palette; no off-palette colors are introduced.
- The redesign MUST NOT regress any existing accessibility, security, or performance guarantees from the project foundation.

## Out of Scope

- New backend features, API endpoints, or business logic.
- AI content generation, template engine, or PDF export features.
- New user roles, permissions, or admin tooling.
- New authentication providers beyond what the project foundation already supports.
- New pages outside the homepage, dashboard, login, registration, and template library unless explicitly requested.
- Internationalization beyond the existing single-language baseline.
- Dark mode or theme switching (a future feature).
- Marketing pages beyond the homepage and login (e.g., a dedicated About or Contribute page is not part of this redesign).
