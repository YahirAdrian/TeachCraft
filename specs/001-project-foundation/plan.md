# Implementation Plan: Project Foundation

**Branch**: `001-project-foundation` | **Date**: 2026-07-01 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-project-foundation/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Establish the technical foundation for TeachCraft by setting up a stateless Laravel API and a React with TypeScript frontend, connected to a MySQL database. The foundation covers user registration, authentication, role-based authorization, API versioning, environment configuration, and a basic application layout with client-side routing and a consistent design system. Future features such as AI worksheet generation, template management, and PDF export will be built on top of this foundation but are explicitly out of scope.

## Technical Context

**Language/Version**: PHP 8.2+ (Laravel backend), TypeScript 5.x (React frontend)

**Primary Dependencies**: Laravel 11.x, React 18.x, Tailwind CSS 3.x, React Router 6.x, TanStack Query (React Query), MySQL 8.x

**Storage**: MySQL 8.x for persistent data; Redis optional for queues/cache in later features

**Testing**: PHPUnit for backend, Vitest/Jest for frontend unit tests, Pest or PHPUnit for API integration tests

**Target Platform**: Modern web browsers; API accessible over HTTPS in production

**Project Type**: Web application with separate backend API and single-page frontend

**Performance Goals**: Public pages load in under 2 seconds; read-heavy endpoints target p95 latency under 200 milliseconds; support at least 1,000 concurrent authenticated users

**Constraints**: Backend must remain stateless for horizontal scaling; all user input validated and sanitized; encrypted transport in production; secrets managed via environment variables outside version control

**Scale/Scope**: Foundation supporting thousands of registered users; no heavy background processing required for this feature

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Gates are determined by `.specify/memory/constitution.md` (the TeachCraft Constitution). Plans MUST verify alignment with Tech Standards, Security Requirements, Performance and Scalability, Code Standards, and Testing Policy before implementation begins.

### Tech Standards

- **Approved stack**: Laravel (PHP), React, TypeScript, Tailwind CSS, React Query, React Router, MySQL. All are part of the approved stack. No new runtime language, framework, or database is introduced.
- **Framework usage**: Backend will use Eloquent ORM, migrations, Form Requests, Policies/Gates, and Sanctum for API authentication. Frontend will use functional React components and hooks.
- **Architecture**: Clear `/backend` and `/frontend` separation at repository root. API versioned under `/api/v1/`. Business logic placed in domain services, not controllers.

### Security Requirements

- **Authentication**: Email-based registration and login supported; OAuth (Google) deferred to a later feature per the spec. Registration requires name, email, and a secure password (minimum 8 characters with at least one uppercase letter, one lowercase letter, and one number). Passwords hashed with bcrypt via Laravel. API authentication uses Sanctum tokens that expire after 24 hours.
- **Authorization**: Role-based access enforced with Laravel Policies and Gates. Admin actions restricted to users with the administrator role.
- **Data protection**: HTTPS/TLS in production. Secrets stored in `.env` and documented in `.env.example`; never committed.
- **Input validation**: All user input validated through Form Requests before processing. Registration validates name, unique email, matching password confirmation, and the password-complexity rule. Output escaped via React and Laravel's default escaping.
- **Rate limiting**: Applied to authentication and public endpoints.

### Performance and Scalability

- **Statelessness**: API remains stateless; session/token state stored in the database via Sanctum.
- **Response times**: Synchronous auth endpoints complete quickly. No long-running operations in this feature.
- **Scalability**: Object storage and queue workers not required for the foundation but the architecture preserves statelessness for future horizontal scaling.

### Code Standards

- **Organization**: Backend organized by domain under `/backend/app` (`Http/Controllers/Api/V1`, `Services`, `Models`, `Policies`). Frontend organized by feature under `/frontend/src` (`components`, `pages`, `services`, `hooks`).
- **Naming**: PHP classes use `PascalCase`; methods and variables `camelCase`; database tables/columns `snake_case`; React components `PascalCase`; hooks prefixed with `use`; files/directories `kebab-case`; RESTful routes plural nouns.
- **Documentation**: Public classes/methods include PHPDoc/JSDoc. Environment variables documented in `.env.example`.

### Testing Policy

- **Unit tests** cover services, validators, and domain logic.
- **Integration tests** cover API endpoints and database interactions using a dedicated test database.
- **End-to-end tests** cover the critical login and registration paths.
- Minimum coverage target for backend domain logic is 80%. No failing tests merged to main.

**Gate Result**: PASS. No constitution violations identified for the Project Foundation scope.

## Project Structure

### Documentation (this feature)

```text
specs/001-project-foundation/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

The repository already contains a Laravel project under `/backend` and an empty `/frontend` directory. The foundation will extend these existing structures rather than create new project roots.

```text
backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/
│   │   │       └── V1/
│   │   │           ├── AuthController.php
│   │   │           └── UserController.php
│   │   └── Requests/
│   │       └── Api/
│   │           └── V1/
│   │               ├── RegisterRequest.php
│   │               └── LoginRequest.php
│   ├── Models/
│   │   └── User.php
│   ├── Policies/
│   │   └── UserPolicy.php
│   ├── Services/
│   │   └── Auth/
│   │       ├── RegisterService.php
│   │       └── LoginService.php
│   └── Providers/
│       └── AuthServiceProvider.php (register gates)
├── config/
├── database/
│   ├── migrations/
│   │   ├── 0001_01_01_000000_create_users_table.php (extend for role)
│   │   └── ...
│   └── seeders/
│       └── AdminUserSeeder.php
├── routes/
│   └── api.php          # /api/v1/ group
├── tests/
│   ├── Feature/
│   │   └── Api/
│   │       └── V1/
│   │           ├── AuthTest.php
│   │           └── UserTest.php
│   └── Unit/
│       └── Services/
│           └── Auth/
│               ├── RegisterServiceTest.php
│               └── LoginServiceTest.php
├── .env.example
└── composer.json

frontend/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MainLayout.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       └── Input.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   └── DashboardPage.tsx
│   ├── services/
│   │   ├── api.ts
│   │   └── auth.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   └── useApi.ts
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── router/
│   │   └── index.tsx
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── tests/
│   ├── unit/
│   └── e2e/
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── package.json

assets/                                     # UI Design resources and references
assets/mockup                               # Homepage mockups
```

**Structure Decision**: Use the existing `/backend` Laravel project and initialize `/frontend` as a Vite + React + TypeScript project. This matches the approved architecture and keeps backend/frontend separation clear. Backend code is organized by domain under `/backend/app`; frontend code is organized by feature under `/frontend/src`.

## Implementation Order

1. **Backend project structure and environment**
   - Verify Laravel installation and directory structure.
   - Update `.env.example` with all required variables (database, app key, Sanctum, frontend URL).
   - Configure database connection and test connectivity.
   - Set up API routing group for `/api/v1/`.

2. **Database and user model**
   - Create/extend users migration to include role column.
   - Define `User` model with fillable fields, hidden fields, and casts.
   - Create `AdminUserSeeder` for initial administrator account.
   - Run migrations and seeders in local and test environments.

3. **Authentication foundation**
   - Implement registration endpoint with validation for name, email, password confirmation, and password complexity (8+ chars with uppercase, lowercase, and number).
   - Implement login endpoint issuing Sanctum tokens with a 24-hour expiration.
   - Implement logout endpoint revoking tokens.
   - Implement authenticated user profile endpoint.
   - Add rate limiting to auth endpoints.

4. **Authorization foundation**
   - Define Gates/Policies for admin vs. teacher access.
   - Implement user listing endpoint restricted to administrators.
   - Add middleware to protect routes requiring authentication or admin role.

5. **Frontend project setup**
   - Initialize Vite React TypeScript project in `/frontend`.
   - Configure Tailwind CSS.
   - Configure TypeScript path aliases and linter/formatter.

6. **Frontend API client and auth context**
   - Create API client with base URL pointing to `/api/v1/`.
   - Implement auth context for global authentication state.
   - Create auth service methods (register, login, logout, fetch user).
   - Store and attach Sanctum token to requests.

7. **Frontend routing and layout**
   - Set up React Router with public and protected routes.
   - Create `MainLayout` with header, footer, and navigation.
   - Implement Home, Login, Register, and Dashboard pages.
   - Implement redirect behavior for unauthenticated UI routes; API routes return 401 JSON responses.

8. **Testing and validation**
   - Write backend unit tests for auth services.
   - Write backend feature tests for API endpoints.
   - Write frontend unit tests for auth hooks and components.
   - Add end-to-end validation steps to `quickstart.md`.

9. **Documentation and environment parity**
   - Update `/docs/quickstart.md` with setup steps.
   - Ensure `.env.example` is complete.
   - Run linting and test suites; fix failures.

## Future Extensibility Considerations

- **API versioning**: All routes live under `/api/v1/` so breaking changes in future features can be introduced as `/api/v2/` without affecting existing clients.
- **Queue workers**: The backend remains stateless; when AI generation and PDF export are implemented, they will use queue workers without changes to the auth or layout foundation.
- **Roles and permissions**: The role column on users supports future role expansion (e.g., contributor, reviewer) without schema changes.
- **Frontend feature modules**: The `/frontend/src/pages` and `/frontend/src/services` structure allows new features to add pages and services without refactoring the router or layout.
- **OAuth**: The auth service abstraction allows adding OAuth providers later without changing the auth context or protected-route logic.
- **Object storage**: File storage disks can be configured later for template uploads and generated worksheets.
