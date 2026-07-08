---
description: "Task list for the UI Redesign feature"
---

# Tasks: UI Redesign

**Input**: Design documents from `/specs/003-ui-redesign/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Vitest unit tests are included for the design-system primitives, the `<Asset>` fallback helper, and key page renderings. The visual-review pass is performed manually per `quickstart.md` step 9.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing. The design system (US5) is largely covered by Foundational phase tasks; a smaller Phase 7 confirms the design-system foundations are reusable across all pages.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4, US5)
- Include exact file paths in descriptions

## Path Conventions

- **Frontend source**: `frontend/src/`
- **Backend mirror**: `backend/assets/`
- **Tests**: `frontend/tests/`
- **Configuration**: `frontend/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Mirror assets, upgrade Tailwind to v4, and prepare the frontend configuration.

- [ ] T001 Mirror the top-level `assets/` folder into `backend/assets/` per FR-012
- [ ] T002 Mirror the top-level `assets/` folder into `frontend/src/assets/` so Vite can bundle brand assets
- [ ] T003 Uninstall `tailwindcss@^3.4.19` and install `tailwindcss@^4.0.0` plus `@tailwindcss/vite` in `frontend/package.json`
- [ ] T004 Register the Tailwind 4 Vite plugin in `frontend/vite.config.ts` and simplify `frontend/postcss.config.js`
- [ ] T005 [P] Delete the legacy `frontend/tailwind.config.js` (Tailwind 4 uses CSS-first config)
- [ ] T006 Rewrite `frontend/src/index.css` with `@import "tailwindcss";` and the `@theme` block exposing `sherwood-green`, `secondary`, and `neon-carrot` palette tokens from `assets/palette.css`

**Checkpoint**: Tailwind 4 is installed, the brand palette is wired into the theme, and the assets folders are mirrored. Foundational phase can begin.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the design-system primitives, the missing-asset helper, and the three top-level layouts. Blocks every user story.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [ ] T007 Create the `Asset` helper component in `frontend/src/components/ui/Asset.tsx` per `contracts/assets.md` (renders an `ImportedAsset` with a placeholder fallback for missing files)
- [ ] T008 [P] [US5] Vitest unit test for the `Asset` fallback in `frontend/tests/unit/Asset.test.tsx`
- [ ] T009 [P] Create the `Button` primitive in `frontend/src/components/ui/Button.tsx` per `contracts/design-system.md#button` (variants: primary, secondary, ghost, social; sizes: sm, md, lg)
- [ ] T010 [P] Create the `Input` primitive in `frontend/src/components/ui/Input.tsx` per `contracts/design-system.md#input` (variants: text, email, password, search)
- [ ] T011 [P] Create the `Card` primitive in `frontend/src/components/ui/Card.tsx` per `contracts/design-system.md#card` (variants: template, feature, auth)
- [ ] T012 [P] Create the `Pill` primitive in `frontend/src/components/ui/Pill.tsx` per `contracts/design-system.md#pill` (variants: category, tag)
- [ ] T013 [P] Create the `SocialButton` primitive in `frontend/src/components/ui/SocialButton.tsx` (wraps `Button` with provider icon for Google and Microsoft sign-in)
- [ ] T014 [P] Create the `TrustBadge` primitive in `frontend/src/components/ui/TrustBadge.tsx` (the "Trusted by thousands of teachers" badge with shield icon)
- [ ] T015 Create the `Hero` primitive in `frontend/src/components/ui/Hero.tsx` per `contracts/design-system.md#hero` (variants: guest, dashboard)
- [ ] T016 Create the `Header` component in `frontend/src/components/layout/Header.tsx` per `contracts/design-system.md#header` (top header for logged-out users)
- [ ] T017 Create the `Sidebar` component in `frontend/src/components/layout/Sidebar.tsx` per `contracts/design-system.md#sidebar` (left sidebar for authenticated users)
- [ ] T018 Create the `Footer` component in `frontend/src/components/layout/Footer.tsx` (legal links: Terms, Privacy, Contact)
- [ ] T019 Create the `PublicLayout` in `frontend/src/components/layout/PublicLayout.tsx` per `contracts/layouts.md#publiclayout` (mounts `Header` and `<Outlet />`)
- [ ] T020 Create the `AuthLayout` in `frontend/src/components/layout/AuthLayout.tsx` per `contracts/layouts.md#authlayout` (split-screen marketing + form)
- [ ] T021 Create the `DashboardLayout` in `frontend/src/components/layout/DashboardLayout.tsx` per `contracts/layouts.md#dashboardlayout` (sidebar + content for authenticated users)
- [ ] T022 Update the router in `frontend/src/router/index.tsx` to mount `PublicLayout`, `AuthLayout`, and `DashboardLayout` at the corresponding route groups
- [ ] T023 [P] [US5] Vitest unit tests for the design-system primitives in `frontend/tests/unit/design-system/` (one file per primitive)

**Checkpoint**: Foundation ready — the design-system module, all three layouts, and the router are in place. User story implementation can begin.

---

## Phase 3: User Story 1 - Visitor Experiences Branded Homepage (Priority: P1) 🎯 MVP

**Goal**: A logged-out visitor lands on a branded homepage that matches `@assets/mockup/Home (guest).png`, communicates the value proposition, and surfaces template cards.

**Independent Test**: Open the homepage while logged out, confirm the header, hero, search input, "Generate with AI" button, and at least four template cards render per the mockup at desktop, tablet, and mobile widths.

### Tests for User Story 1 (OPTIONAL - included per spec acceptance scenarios)

- [ ] T024 [P] [US1] Vitest render test for `HomePage` in `frontend/tests/unit/pages/HomePage.test.tsx` asserting header, hero, search, and resource grid are present
- [ ] T025 [P] [US1] Vitest snapshot test for `HomePage` at desktop width in `frontend/tests/unit/pages/HomePage.snapshot.test.tsx`

### Implementation for User Story 1

- [ ] T026 [P] [US1] Create a static fixture of `TemplateCard` view-models in `frontend/src/data/template-cards.ts` per `data-model.md#entity-templatecard` (at least 4 cards)
- [ ] T027 [US1] Redesign `frontend/src/pages/HomePage.tsx` to compose `Header`, `Hero` (variant `guest`), search `Input`, and a responsive `Card` grid for "Explore resources"
- [ ] T028 [US1] Wire the search input state and "Generate with AI" action handlers in `frontend/src/pages/HomePage.tsx` (handlers are no-ops or navigate to `/login` while logged out)
- [ ] T029 [US1] Add a static category helper in `frontend/src/data/categories.ts` exporting the nine categories from `contracts/layouts.md#dashboardlayout` (reused by US4)
- [ ] T030 [US1] Apply responsive Tailwind classes to `HomePage.tsx` so the layout reflows at 360px, 768px, and 1280px

**Checkpoint**: User Story 1 is fully functional and matches the guest mockup at desktop width; the layout is responsive at tablet and mobile widths.

---

## Phase 4: User Story 2 - Authenticated User Has a Personalized Dashboard (Priority: P1)

**Goal**: A logged-in teacher sees a dashboard that matches `@assets/mockup/home (logged in).png`, with a sidebar, a "Create with AI" hero, category pills, and a resource grid.

**Independent Test**: Log in as a teacher, confirm the sidebar (Home, Explore, Saved, Creations, My courses), the hero relabeled "Create with AI," the "Browse by category" pill row, and the "Explore resources" grid render per the mockup.

### Tests for User Story 2

- [ ] T031 [P] [US2] Vitest render test for `DashboardPage` in `frontend/tests/unit/pages/DashboardPage.test.tsx` asserting sidebar, hero, pills, and resource grid are present
- [ ] T032 [P] [US2] Vitest snapshot test for `DashboardPage` at desktop width in `frontend/tests/unit/pages/DashboardPage.snapshot.test.tsx`

### Implementation for User Story 2

- [ ] T033 [P] [US2] Create a `CategoryPill` data helper in `frontend/src/data/category-pills.ts` (id, label, icon) per `data-model.md#entity-categorypill`
- [ ] T034 [US2] Redesign `frontend/src/pages/DashboardPage.tsx` to compose `DashboardLayout`, `Hero` (variant `dashboard`), `Pill` row, and a responsive `Card` grid
- [ ] T035 [US2] Wire the active pill state in `frontend/src/pages/DashboardPage.tsx` so clicking a pill updates the active filter
- [ ] T036 [US2] Apply responsive Tailwind classes to `DashboardPage.tsx` so the sidebar collapses into a menu on mobile and the content stacks vertically

**Checkpoint**: User Story 2 is fully functional and matches the logged-in mockup at desktop width; mobile collapse works.

---

## Phase 5: User Story 3 - Teacher Signs In or Creates an Account (Priority: P1)

**Goal**: The login and register pages use a split-screen layout that matches `@assets/mockup/login.png`, with marketing on the left and a sign-in card on the right.

**Independent Test**: Open the login page while logged out, confirm the split layout (marketing headline, hero image, trust badge on the left; sign-in card with email, password, Remember me, Forgot password?, Sign in, social buttons, "Create one" link on the right). Verify the register page follows the same visual language.

### Tests for User Story 3

- [ ] T037 [P] [US3] Vitest render test for `LoginPage` in `frontend/tests/unit/pages/LoginPage.test.tsx` asserting marketing column, sign-in card, and social buttons are present
- [ ] T038 [P] [US3] Vitest render test for `RegisterPage` in `frontend/tests/unit/pages/RegisterPage.test.tsx` asserting the same visual language as the login page
- [ ] T039 [P] [US3] Vitest test for the `AuthLayout` responsive behavior in `frontend/tests/unit/layouts/AuthLayout.test.tsx` (two-column at ≥1024px, stacked at ≥768px, marketing hidden at <768px)

### Implementation for User Story 3

- [ ] T040 [P] [US3] Create the marketing-column static content in `frontend/src/data/auth-marketing.ts` (headline, subline, hero image import, trust badge props) per the login mockup
- [ ] T041 [US3] Redesign `frontend/src/pages/LoginPage.tsx` to render under `AuthLayout` and compose the `Input`, `Button`, `SocialButton`, and `TrustBadge` primitives
- [ ] T042 [US3] Wire the login form state in `frontend/src/pages/LoginPage.tsx` (email, password, rememberMe) without modifying the existing auth submission
- [ ] T043 [US3] Redesign `frontend/src/pages/RegisterPage.tsx` to render under `AuthLayout` with name, email, password, and password confirmation fields
- [ ] T044 [US3] Apply responsive Tailwind classes to `LoginPage.tsx` and `RegisterPage.tsx` so the marketing column hides on mobile and the form uses the full width

**Checkpoint**: User Story 3 is fully functional; the login and register pages match the mockup and degrade gracefully on mobile.

---

## Phase 6: User Story 4 - Teachers Browse and Filter the Template Library (Priority: P2)

**Goal**: A teacher can browse the template library with a search field, a category filter, a responsive grid, and a clear empty state.

**Independent Test**: Open the library page, confirm the responsive grid, search, filter, and empty state render per the design system.

### Tests for User Story 4

- [ ] T045 [P] [US4] Vitest render test for `ExplorePage` in `frontend/tests/unit/pages/ExplorePage.test.tsx` asserting search, filter, and grid are present
- [ ] T046 [P] [US4] Vitest test for the empty state in `frontend/tests/unit/pages/ExplorePage.empty.test.tsx` (renders empty message and "Clear filters" action when no matches)

### Implementation for User Story 4

- [ ] T047 [US4] Redesign `frontend/src/pages/ExplorePage.tsx` (or add a new `TemplateLibraryPage.tsx`) to compose the search `Input`, the `Pill` row, and a responsive `Card` grid
- [ ] T048 [US4] Wire the search and filter state in `ExplorePage.tsx` so changing the query or pill filters the visible cards
- [ ] T049 [US4] Add an empty state component in `frontend/src/components/ui/EmptyState.tsx` and use it when no cards match the active filter
- [ ] T050 [US4] Apply responsive Tailwind classes to `ExplorePage.tsx` for the search, filter row, and grid at 360px, 768px, and 1280px

**Checkpoint**: User Story 4 is fully functional; the library page is searchable, filterable, and shows a clear empty state.

---

## Phase 7: User Story 5 - Design System, Assets, and Responsive Foundations (Priority: P1)

**Goal**: Confirm the design-system primitives, the missing-asset fallback, and the asset mirror satisfy FR-001, FR-002, FR-011, FR-012, and FR-013 across the redesigned pages.

**Independent Test**: Use the design-system primitives in at least 80% of the pages touched by this redesign, confirm missing assets do not break the build, and confirm responsive behavior at 360px, 768px, and 1280px.

### Tests for User Story 5

- [ ] T051 [P] [US5] Vitest test for the brand palette theme in `frontend/tests/unit/theme/palette.test.ts` asserting every `sherwood-green`, `secondary`, and `neon-carrot` step from `assets/palette.css` is present in the generated CSS
- [ ] T052 [P] [US5] Vitest test for the missing-asset fallback in `frontend/tests/unit/Asset.missing.test.tsx` asserting the build does not fail and the placeholder renders

### Implementation for User Story 5

- [ ] T053 [US5] Audit the redesigned pages (`HomePage`, `DashboardPage`, `LoginPage`, `RegisterPage`, `ExplorePage`) to confirm each uses design-system primitives rather than ad-hoc styles
- [ ] T054 [US5] Add a JSDoc comment block to each design-system primitive in `frontend/src/components/ui/` referencing the contract in `contracts/design-system.md`
- [ ] T055 [US5] Add a script at `frontend/scripts/sync-assets.mjs` (documented in `quickstart.md`) that re-runs the asset mirror from `assets/` to `frontend/src/assets/` and `backend/assets/`
- [ ] T056 [US5] Update `frontend/README.md` to document the Tailwind 4 setup, the design system, and the asset mirror process

**Checkpoint**: The design system is reusable, the asset mirror is repeatable, and the responsive foundations are in place across all redesigned pages.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories.

- [ ] T057 [P] Run `npm run lint` in `frontend/` and resolve any lint errors
- [ ] T058 [P] Run `npm run test` in `frontend/` and ensure all Vitest unit tests pass
- [ ] T059 Capture screenshots of the redesigned pages at 360px, 768px, and 1280px and compare them against the mockups (visual-review pass per `quickstart.md` step 9)
- [ ] T060 [P] Update `docs/quickstart.md` with the new frontend setup, the Tailwind 4 upgrade, and the asset mirror step
- [ ] T061 [P] Add a final integration smoke test in `frontend/tests/integration/responsive.test.tsx` asserting no horizontal scroll or unreadable text at 360px, 768px, and 1280px
- [ ] T062 Final pass: confirm no hard-coded hex values exist outside `assets/palette.css` and the `@theme` block in `frontend/src/index.css` (SC-004)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately on branch `003-ui-redesign`.
- **Foundational (Phase 2)**: Depends on Setup (Phase 1) completion. BLOCKS all user stories.
- **User Stories (Phase 3–7)**: All depend on Foundational (Phase 2) completion.
  - User stories can proceed in parallel (if staffed) after Foundational is complete.
  - Recommended sequential order: US1 → US2 → US3 → US4 → US5 (P1 stories first, then P2, then the cross-cutting US5 confirmation).
- **Polish (Phase 8)**: Depends on all desired user stories being complete.

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational — depends on `Header`, `Hero`, `Input`, `Card` from Phase 2.
- **User Story 2 (P1)**: Can start after Foundational — depends on `DashboardLayout`, `Sidebar`, `Pill`, `Hero` from Phase 2.
- **User Story 3 (P1)**: Can start after Foundational — depends on `AuthLayout`, `Input`, `Button`, `SocialButton`, `TrustBadge` from Phase 2.
- **User Story 4 (P2)**: Can start after Foundational — depends on `Card`, `Pill`, `Input`, `EmptyState` (T049) from Phase 6; can reuse the `categories.ts` data from US1 (T029).
- **User Story 5 (P1)**: Mostly satisfied by Foundational + the four redesigned pages. Phase 7 confirms the design system is reusable and the missing-asset fallback works.

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD pattern).
- Models/data fixtures before pages.
- Static content helpers before page composition.
- Core implementation before responsive adaptation.

### Parallel Opportunities

- Phase 1: T001, T002, T005 can run in parallel; T003 → T004 is sequential.
- Phase 2: All `[P]` design-system primitive tasks (T009–T014, T016–T018) can run in parallel; `Asset` (T007) blocks the primitives.
- Phase 3 (US1): T024, T025, T026, T029 can run in parallel; T027, T028, T030 are sequential.
- Phase 4 (US2): T031, T032, T033 can run in parallel; T034, T035, T036 are sequential.
- Phase 5 (US3): T037, T038, T039, T040 can run in parallel; T041–T044 are sequential.
- Phase 6 (US4): T045, T046 can run in parallel; T047–T050 are sequential.
- Phase 7 (US5): T051, T052, T053, T054, T056 can run in parallel; T055 can run in parallel with T051/T052.

---

## Parallel Example: User Story 1

```bash
# Launch all tests and data fixtures for User Story 1 together:
Task: "Vitest render test for HomePage in frontend/tests/unit/pages/HomePage.test.tsx"
Task: "Vitest snapshot test for HomePage at desktop width in frontend/tests/unit/pages/HomePage.snapshot.test.tsx"
Task: "Create static fixture of TemplateCard view-models in frontend/src/data/template-cards.ts"
Task: "Add static category helper in frontend/src/data/categories.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1 (Homepage)
4. **STOP and VALIDATE**: Confirm the homepage matches `@assets/mockup/Home (guest).png` at desktop width and reflows correctly at 360px, 768px, and 1280px.
5. Deploy/demo if ready

### Incremental Delivery

1. Setup + Foundational → Tailwind 4, design system, and layouts ready.
2. Add US1 → Guest homepage is shippable.
3. Add US2 → Authenticated dashboard is shippable.
4. Add US3 → Login and register pages are shippable.
5. Add US4 → Template library is shippable.
6. Add US5 → Cross-cutting design-system confirmation.
7. Polish → lint, tests, visual review, docs.

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together.
2. Once Foundational is done:
   - Developer A: User Story 1 (Homepage)
   - Developer B: User Story 2 (Dashboard)
   - Developer C: User Story 3 (Login/Register)
3. User Story 4 can be picked up once `categories.ts` (T029) and `EmptyState` (T049) are landed.
4. User Story 5 is a cross-cutting review and is best done after the four redesigned pages are in place.

---

## Notes

- `[P]` tasks = different files, no dependencies.
- `[Story]` label maps task to a specific user story for traceability.
- Each user story is independently completable and testable.
- Verify tests fail before implementing (TDD).
- Commit after each task or logical group.
- Stop at any checkpoint to validate a story independently.
- Avoid: vague tasks, same-file conflicts, cross-story dependencies that break independence.
- The Vitest screenshot harness is not a separate task — it is exercised during the visual-review pass in Phase 8 (T059) and is documented in `quickstart.md` step 9.
