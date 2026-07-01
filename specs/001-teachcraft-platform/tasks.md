# Tasks: TeachCraft Core Platform

**Input**: Design documents from `/specs/001-teachcraft-platform/`

**Prerequisites**: [plan.md](plan.md) (required), [spec.md](spec.md) (required for user stories), [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/)

**Tests**: Tests are included as cross-cutting tasks in the final phase. Per-feature tests are implied during implementation tasks.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 [P] Initialize frontend project with Vite, React, TypeScript, Tailwind CSS, React Query, and React Router in `frontend/`
- [ ] T002 [P] Configure backend environment variables and storage disks in `backend/.env.example` and `backend/config/filesystems.php`
- [ ] T003 [P] Configure Laravel Pint for PHP and ESLint/Prettier for TypeScript in `backend/pint.json` and `frontend/.eslintrc.cjs`
- [ ] T004 [P] Set up testing harness (PHPUnit config, factories, Jest/Vitest config) in `backend/phpunit.xml` and `frontend/vitest.config.ts`
- [ ] T005 Configure Redis queue driver and Horizon dashboard in `backend/config/queue.php` and `backend/config/horizon.php`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T006 Create `users` migration and `User` model in `backend/database/migrations/..._create_users_table.php` and `backend/app/Models/User.php`
- [ ] T007 Configure Sanctum/Passport token guard and Laravel Socialite in `backend/config/sanctum.php` and `backend/config/services.php`
- [ ] T008 Implement `AuthController` for email login, registration, password reset, and OAuth callback in `backend/app/Http/Controllers/Api/V1/AuthController.php`
- [ ] T009 Create `courses` migration and `Course` model in `backend/database/migrations/..._create_courses_table.php` and `backend/app/Models/Course.php`
- [ ] T010 Implement `CourseService` and `CoursesController` in `backend/app/Services/CourseService.php` and `backend/app/Http/Controllers/Api/V1/CoursesController.php`
- [ ] T011 Create `templates`, `categories`, `tags`, and `bookmarks` migrations and models in `backend/database/migrations/` and `backend/app/Models/`
- [ ] T012 Define API versioning, route groups, and base middleware in `backend/routes/api.php`
- [ ] T013 Implement Laravel Policies and Gates for ownership and admin checks in `backend/app/Policies/`
- [ ] T014 Configure object storage disks and file upload validation rules in `backend/config/filesystems.php` and `backend/app/Http/Requests/`
- [ ] T015 Implement core `TemplateEngine` placeholder parser for PPTX in `backend/app/Services/Template/TemplateEngine.php`

**Checkpoint**: Foundation ready — user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Teacher Generates a Customized Worksheet (Priority: P1) 🎯 MVP

**Goal**: Enable a teacher to select a template, provide course context, generate AI-customized content, and download a print-ready PDF.

**Independent Test**: Register as a teacher, create a course, select a published template, request worksheet generation, poll until completed, and download the PDF.

### Implementation for User Story 1

- [ ] T016 [US1] Create `worksheet_generations` migration and `WorksheetGeneration` model in `backend/database/migrations/..._create_worksheet_generations_table.php` and `backend/app/Models/WorksheetGeneration.php`
- [ ] T017 [P] [US1] Implement OpenAI service abstraction in `backend/app/Services/Ai/OpenAiService.php`
- [ ] T018 [P] [US1] Implement prompt builder service in `backend/app/Services/Ai/PromptBuilder.php`
- [ ] T019 [US1] Implement AI output validation service in `backend/app/Services/Ai/ContentValidator.php`
- [ ] T020 [P] [US1] Implement AI output sanitization service for rendered content in `backend/app/Services/Ai/OutputSanitizer.php`
- [ ] T021 [US1] Implement placeholder injection in completed PPTX in `backend/app/Services/Template/PlaceholderInjector.php`
- [ ] T022 [P] [US1] Implement `GenerateWorksheetJob` in `backend/app/Jobs/GenerateWorksheetJob.php`
- [ ] T023 [US1] Implement `GenerationsController` for generation requests and job status polling in `backend/app/Http/Controllers/Api/V1/GenerationsController.php`
- [ ] T024 [US1] Implement PDF conversion job using a PHP PPTX-to-PDF library in `backend/app/Jobs/ConvertWorksheetToPdfJob.php`
- [ ] T025 [US1] Implement signed download URL endpoint in `backend/app/Http/Controllers/Api/V1/GenerationsController.php`
- [ ] T026 [P] [US1] Frontend: build worksheet generation form and course selector in `frontend/src/pages/GenerateWorksheet.tsx`
- [ ] T027 [US1] Frontend: implement generation job status polling and PDF download in `frontend/src/hooks/useGenerationJob.ts`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Teacher Finds and Reuses a Template (Priority: P2)

**Goal**: Enable teachers to discover templates through search and filters, view details and pre-filled versions, and bookmark favorites.

**Independent Test**: Browse templates, apply filters, view a template detail page, and bookmark a template.

### Implementation for User Story 2

- [ ] T028 [US2] Implement template search, filter, and pagination service in `backend/app/Services/Template/TemplateSearchService.php`
- [ ] T029 [US2] Implement template listing endpoint in `backend/app/Http/Controllers/Api/V1/TemplatesController.php`
- [ ] T030 [US2] Implement template detail endpoint including versions in `backend/app/Http/Controllers/Api/V1/TemplatesController.php`
- [ ] T031 [US2] Implement bookmark toggle and list endpoints in `backend/app/Http/Controllers/Api/V1/BookmarksController.php`
- [ ] T032 [P] [US2] Frontend: build template library page with search and filters in `frontend/src/pages/TemplateLibrary.tsx`
- [ ] T033 [US2] Frontend: build template detail page in `frontend/src/pages/TemplateDetail.tsx`
- [ ] T034 [US2] Frontend: build bookmarks page in `frontend/src/pages/Bookmarks.tsx`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Teacher Publishes a Worksheet Template (Priority: P3)

**Goal**: Enable a teacher to upload a PPTX template, have placeholders extracted, add metadata, and publish it for the community.

**Independent Test**: Register as a teacher, upload a PPTX file with placeholders, enter metadata, and verify the template appears in the library.

### Implementation for User Story 3

- [ ] T035 [US3] Create `template_versions` migration and `TemplateVersion` model in `backend/database/migrations/..._create_template_versions_table.php` and `backend/app/Models/TemplateVersion.php`
- [ ] T036 [US3] Implement PPTX upload endpoint with validation in `backend/app/Http/Controllers/Api/V1/TemplatesController.php`
- [ ] T037 [US3] Implement PPTX sandbox/scanning before parsing (e.g., ClamAV scan or headless conversion) in `backend/app/Services/Template/TemplateScanner.php`
- [ ] T038 [US3] Implement placeholder extraction on upload in `backend/app/Services/Template/PlaceholderExtractor.php`
- [ ] T039 [US3] Implement thumbnail generation from first slide in `backend/app/Jobs/GenerateTemplateThumbnailJob.php`
- [ ] T040 [US3] Implement template metadata submission and slug generation in `backend/app/Services/Template/TemplateService.php`
- [ ] T041 [US3] Implement template version creation endpoint in `backend/app/Http/Controllers/Api/V1/TemplateVersionsController.php`
- [ ] T042 [P] [US3] Frontend: build template upload form in `frontend/src/pages/UploadTemplate.tsx`
- [ ] T043 [US3] Frontend: build template metadata and version editor in `frontend/src/pages/EditTemplate.tsx`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T044 [P] Implement usage quota enforcement for generations and downloads in `backend/app/Services/Billing/QuotaService.php`
- [ ] T045 [P] Add rate limiting to authentication, generation, and public endpoints in `backend/app/Providers/RouteServiceProvider.php`
- [ ] T046 [P] Add security headers and HTTPS enforcement middleware in `backend/app/Http/Middleware/SecurityHeaders.php`
- [ ] T047 [P] Implement caching for template lists, categories, and popular templates in `backend/app/Services/Template/TemplateCacheService.php`
- [ ] T048 [P] Add structured logging and error tracking integration in `backend/config/logging.php`
- [ ] T049 [P] Add `/health` endpoint for uptime and dependency checks in `backend/app/Http/Controllers/Api/V1/HealthController.php`
- [ ] T050 [P] Implement frontend unit and end-to-end tests for critical paths in `frontend/tests/`
- [ ] T051 [P] Implement backend integration tests for API contracts in `backend/tests/Feature/`
- [ ] T052 [P] Generate and publish API documentation with OpenAPI/Scribe in `backend/resources/docs/`
- [ ] T053 [P] Run validation scenarios from `quickstart.md` end-to-end
- [ ] T054 [P] Implement audit logging for admin and security-sensitive actions in `backend/app/Services/Audit/AuditLogger.php`
- [ ] T055 [P] Conduct WCAG 2.1 AA accessibility audit and remediate frontend issues in `frontend/src/components/`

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

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — needs Course and Template models from foundational
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) — needs Template model and community entities from foundational
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) — needs Template model and TemplateEngine from foundational

### Within Each User Story

- Models before services
- Services before endpoints
- Backend endpoints before frontend pages
- Core implementation before polish

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all three user stories can start in parallel (if team capacity allows)
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members
- Polish phase tasks marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch all backend service tasks for User Story 1 together:
Task: "Implement OpenAI service abstraction in backend/app/Services/Ai/OpenAiService.php"
Task: "Implement prompt builder service in backend/app/Services/Ai/PromptBuilder.php"
Task: "Implement AI output validation service in backend/app/Services/Ai/ContentValidator.php"
Task: "Implement placeholder injection in backend/app/Services/Template/PlaceholderInjector.php"

# Launch frontend tasks together after backend endpoints are ready:
Task: "Frontend: build worksheet generation form in frontend/src/pages/GenerateWorksheet.tsx"
Task: "Frontend: implement generation job status polling in frontend/src/hooks/useGenerationJob.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently using `quickstart.md` sections 1–6
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify implementation against API contracts in `contracts/`
- Commit after each task or logical group
- Stop at any checkpoint to validate a story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
