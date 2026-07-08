# Tasks: Project Foundation

**Input**: Design documents from `/specs/001-project-foundation/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are included because the specification's success criterion SC-007 requires automated test coverage of the authentication and layout foundation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Verify Laravel project structure and required PHP version in `backend/composer.json`
- [x] T002 Install and configure Laravel Sanctum in `backend/` (update `composer.json`, publish config, run migrations)
- [x] T003 [P] Update `backend/.env.example` with all required variables (database, app key, Sanctum, frontend URL, mail placeholders)
- [x] T004 [P] Configure CORS in `backend/config/cors.php` to allow the frontend dev server origin
- [x] T005 Initialize Vite React TypeScript project in `frontend/` (scaffold `index.html`, `src/main.tsx`, `src/App.tsx`, `package.json`, `tsconfig.json`, `vite.config.ts`)
- [x] T006 [P] Install frontend dependencies in `frontend/package.json` (Tailwind CSS, PostCSS, Autoprefixer, React Router, TanStack Query, axios)
- [x] T007 [P] Configure Tailwind CSS in `frontend/tailwind.config.js`, `frontend/postcss.config.js`, and `frontend/src/index.css`
- [x] T008 [P] Configure TypeScript path aliases in `frontend/tsconfig.json` and set up ESLint/Prettier with initial rules

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T009 Extend the users migration in `backend/database/migrations/` to add the `role` column with default `teacher`
- [x] T010 Define the `User` model in `backend/app/Models/User.php` with fillable fields, hidden password, casts, and role helper methods
- [x] T011 [P] Create `AdminUserSeeder` in `backend/database/seeders/AdminUserSeeder.php` with a documented default admin account
- [x] T012 Set up the `/api/v1/` route group in `backend/routes/api.php` with versioned namespace and middleware
- [x] T013 [P] Configure Sanctum guards and 24-hour token expiration in `backend/config/sanctum.php` and `backend/config/auth.php`
- [x] T014 [P] Create a base API resource or response helper in `backend/app/Http/Resources/Api/V1/` for consistent JSON responses

**Checkpoint**: Foundation ready — user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Teacher Registers and Logs In (Priority: P1) 🎯 MVP

**Goal**: Allow an English teacher to register with name, email, and password, log in, receive a 24-hour access token, and view a protected dashboard.

**Independent Test**: A teacher can register with a name, email, and password via the registration page, log in via the login page, and land on a dashboard. This can be verified through the UI and the `/api/v1/auth/*` endpoints.

### Tests for User Story 1

- [x] T015 [P] [US1] Write backend feature test for registration in `backend/tests/Feature/Api/V1/Auth/RegisterTest.php`
- [x] T016 [P] [US1] Write backend feature test for password complexity validation in `backend/tests/Feature/Api/V1/Auth/PasswordValidationTest.php`
- [x] T017 [P] [US1] Write backend feature test for login in `backend/tests/Feature/Api/V1/Auth/LoginTest.php`
- [x] T018 [P] [US1] Write backend feature test for logout in `backend/tests/Feature/Api/V1/Auth/LogoutTest.php`
- [x] T019 [P] [US1] Write unit test for `RegisterService` in `backend/tests/Unit/Services/Auth/RegisterServiceTest.php`
- [x] T020 [P] [US1] Write unit test for `LoginService` in `backend/tests/Unit/Services/Auth/LoginServiceTest.php`

### Backend Implementation for User Story 1

- [x] T021 [P] [US1] Create `RegisterRequest` in `backend/app/Http/Requests/Api/V1/Auth/RegisterRequest.php` with name, email, password confirmation, and password-complexity rules
- [x] T022 [P] [US1] Create `LoginRequest` in `backend/app/Http/Requests/Api/V1/Auth/LoginRequest.php`
- [x] T023 [US1] Implement `RegisterService` in `backend/app/Services/Auth/RegisterService.php` (depends on T021)
- [x] T024 [US1] Implement `LoginService` in `backend/app/Services/Auth/LoginService.php` (depends on T022)
- [x] T025 [US1] Implement `AuthController` in `backend/app/Http/Controllers/Api/V1/AuthController.php` exposing register, login, logout, and me (depends on T023, T024)
- [x] T026 [US1] Register auth routes under `/api/v1/auth` in `backend/routes/api.php` (depends on T025)
- [x] T027 [P] [US1] Apply rate limiting to auth endpoints in `backend/routes/api.php` or via `backend/app/Providers/RouteServiceProvider.php`

### Frontend Implementation for User Story 1

- [x] T028 [P] [US1] Define authentication TypeScript types in `frontend/src/types/auth.ts`
- [x] T029 [P] [US1] Create API client with base URL and token interceptor in `frontend/src/services/api.ts`
- [x] T030 [P] [US1] Create auth service methods in `frontend/src/services/auth.ts` (register, login, logout, fetch user)
- [x] T031 [US1] Implement `AuthContext` in `frontend/src/contexts/AuthContext.tsx` (depends on T030)
- [x] T032 [P] [US1] Create `useAuth` hook in `frontend/src/hooks/useAuth.ts` (depends on T031)
- [x] T033 [P] [US1] Create `RegisterPage` in `frontend/src/pages/RegisterPage.tsx` with name, email, password, and confirmation fields
- [x] T034 [P] [US1] Create `LoginPage` in `frontend/src/pages/LoginPage.tsx`
- [x] T035 [P] [US1] Create `DashboardPage` in `frontend/src/pages/DashboardPage.tsx`
- [x] T036 [US1] Configure protected routes in `frontend/src/router/index.tsx` with redirect-to-login for unauthenticated UI access (depends on T032, T033, T034, T035)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Administrator Manages User Access (Priority: P2)

**Goal**: Allow an administrator to list registered users and their roles while preventing non-admin users from accessing administrative endpoints.

**Independent Test**: An admin can log in and view the user list. A teacher logging in and attempting to view the user list receives a 403 response or access-denied UI state.

### Tests for User Story 2

- [x] T037 [P] [US2] Write feature test for admin user listing in `backend/tests/Feature/Api/V1/Users/ListUsersTest.php`
- [x] T038 [P] [US2] Write feature test for non-admin access denial in `backend/tests/Feature/Api/V1/Users/ListUsersAuthorizationTest.php`
- [x] T039 [P] [US2] Write unit test for `UserPolicy` in `backend/tests/Unit/Policies/UserPolicyTest.php`

### Backend Implementation for User Story 2

- [x] T040 [P] [US2] Create `UserPolicy` in `backend/app/Policies/UserPolicy.php` with a `viewAny` rule restricted to admins
- [x] T041 [P] [US2] Register authorization gates and policy mappings in `backend/app/Providers/AuthServiceProvider.php`
- [x] T042 [US2] Implement `UserController` list method in `backend/app/Http/Controllers/Api/V1/UserController.php` (depends on T040)
- [x] T043 [US2] Register users route under `/api/v1/users` in `backend/routes/api.php` with auth and admin middleware (depends on T042)

### Frontend Implementation for User Story 2

- [x] T044 [P] [US2] Create `UsersPage` in `frontend/src/pages/UsersPage.tsx`
- [x] T045 [US2] Add admin-only route for `UsersPage` in `frontend/src/router/index.tsx` (depends on T044)
- [x] T046 [US2] Handle 403 responses gracefully in `frontend/src/services/api.ts` error interceptor (depends on T029)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work once US1 login is functional

---

## Phase 5: User Story 3 - Visitor Views Public Layout (Priority: P3)

**Goal**: Provide a consistent public layout with navigation, branding, and clear calls-to-action for visitors who have not yet logged in.

**Independent Test**: A logged-out visitor can open the homepage and navigate between public pages. The header, footer, and styling remain consistent across pages.

### Tests for User Story 3

- [x] T047 [P] [US3] Write frontend unit test for `MainLayout` in `frontend/tests/unit/components/layout/MainLayout.test.tsx`
- [x] T048 [P] [US3] Write frontend unit test for `Header` navigation links in `frontend/tests/unit/components/layout/Header.test.tsx`

### Frontend Implementation for User Story 3

- [x] T049 [P] [US3] Create `Button` component in `frontend/src/components/ui/Button.tsx`
- [x] T050 [P] [US3] Create `Input` component in `frontend/src/components/ui/Input.tsx`
- [x] T051 [P] [US3] Create `Header` component in `frontend/src/components/layout/Header.tsx`
- [x] T052 [P] [US3] Create `Footer` component in `frontend/src/components/layout/Footer.tsx`
- [x] T053 [US3] Create `MainLayout` component in `frontend/src/components/layout/MainLayout.tsx` (depends on T051, T052)
- [x] T054 [P] [US3] Create `HomePage` in `frontend/src/pages/HomePage.tsx`
- [x] T055 [US3] Wrap public routes with `MainLayout` in `frontend/src/router/index.tsx` (depends on T053, T054)
- [x] T056 [P] [US3] Apply consistent Tailwind styling classes across `frontend/src/pages/LoginPage.tsx`, `frontend/src/pages/RegisterPage.tsx`, and `frontend/src/pages/HomePage.tsx`

**Checkpoint**: All user stories should now be functional once US1 login is functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T057 [P] Apply rate limiting to public API endpoints in `backend/routes/api.php` or via `backend/app/Providers/RouteServiceProvider.php`
- [x] T058 [P] Run Laravel Pint code style checks on `backend/` and fix any issues
- [x] T059 [P] Run frontend linter/formatter on `frontend/src/` and fix any issues
- [x] T060 [P] Run backend test suite with `php artisan test` and fix failures
- [x] T061 [P] Run frontend test suite with `npm run test` and fix failures
- [x] T062 [P] Verify `backend/.env.example` documents every required environment variable
- [x] T063 [P] Update `docs/quickstart.md` with the final setup steps for the Project Foundation milestone
- [x] T064 Execute the validation steps in `specs/001-project-foundation/quickstart.md` end-to-end

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) — Builds on auth components from US1 and is testable once US1 login is functional
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) — Builds on pages/routes from US1 and is testable once US1 routing is functional

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models/requests within a story marked [P] can run in parallel
- Frontend pages within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Write backend feature test for registration in backend/tests/Feature/Api/V1/Auth/RegisterTest.php"
Task: "Write backend feature test for password complexity validation in backend/tests/Feature/Api/V1/Auth/PasswordValidationTest.php"
Task: "Write backend feature test for login in backend/tests/Feature/Api/V1/Auth/LoginTest.php"
Task: "Write unit test for RegisterService in backend/tests/Unit/Services/Auth/RegisterServiceTest.php"
Task: "Write unit test for LoginService in backend/tests/Unit/Services/Auth/LoginServiceTest.php"

# Launch form requests in parallel:
Task: "Create RegisterRequest in backend/app/Http/Requests/Api/V1/Auth/RegisterRequest.php"
Task: "Create LoginRequest in backend/app/Http/Requests/Api/V1/Auth/LoginRequest.php"

# Launch frontend pages in parallel once AuthContext is ready:
Task: "Create RegisterPage in frontend/src/pages/RegisterPage.tsx"
Task: "Create LoginPage in frontend/src/pages/LoginPage.tsx"
Task: "Create DashboardPage in frontend/src/pages/DashboardPage.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently using `quickstart.md` scenarios 4.1–4.3
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Run Phase 6 polish tasks and final validation
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (backend + frontend auth)
   - Developer B: User Story 2 (admin authorization)
   - Developer C: User Story 3 (public layout)
3. Stories complete and integrate independently
4. Team reconvenes for Phase 6 polish and validation

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate a story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Future features (AI generation, Template Engine, PDF export, worksheet generation, template marketplace) are explicitly out of scope and must not be implemented
