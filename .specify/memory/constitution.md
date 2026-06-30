<!--
Sync Impact Report
- Version change: 0.0.0-template → 1.0.0
- Modified principles: All placeholders replaced with project-specific principles
- Added sections:
  - Core Principles
  - 1. Tech Standards
  - 2. Security Requirements
  - 3. Performance and Scalability
  - 4. Code Standards
  - 5. Accomplishments and Governance
  - 6. Testing Policy
- Removed sections: None (template placeholders removed)
- Templates requiring updates:
  - .specify/templates/plan-template.md: ✅ updated Constitution Check gate to reference TeachCraft constitution
  - .specify/templates/spec-template.md: ✅ no update required
  - .specify/templates/tasks-template.md: ✅ no update required
  - .specify/templates/checklist-template.md: ✅ no update required
- Follow-up TODOs: None
-->

# TeachCraft Constitution

## Core Principles

### I. Separation of Content and Design
Template creators own layout and visual design; teachers own educational content; the system combines them at generation time. All worksheet generation MUST pass through the Template Engine. Content injection logic MUST NOT be embedded directly in upload handlers or controllers.

### II. API-First, Stateless Backend
The Laravel API is the single source of business logic and data persistence. The React frontend MUST consume backend APIs rather than bypass them. Backend services MUST be stateless so the API can scale horizontally behind a load balancer.

### III. Asynchronous Processing for Heavy Work
AI content generation, PDF export, and large file conversions MUST run on queue workers. Synchronous endpoints MUST return job identifiers and status URLs, not wait for long-running tasks. Queue workers MUST be horizontally scalable and monitored.

### IV. Security and Privacy by Default
Every feature MUST consider authentication, authorization, input validation, and data protection from inception. User data MUST be encrypted in transit and sensitive values MUST never be logged or committed. Security is not a post-implementation review step.

### V. Observable, Tested, Maintainable Code
All code MUST be covered by automated tests appropriate to its layer. Structured logging, error tracking, and health endpoints MUST be in place. Complexity MUST be justified and documented.

## 1. Tech Standards

### Approved Technology Stack
The approved stack is:

- **Frontend**: React, TypeScript, Tailwind CSS, React Query, React Router.
- **Backend**: Laravel (PHP), MySQL.
- **Infrastructure**: Redis (queues and cache), object storage (S3-compatible), queue workers.
- **AI**: Provider-agnostic abstraction supporting OpenAI, Anthropic, or comparable services.

No new runtime language, framework, or database MAY be introduced without an Architecture Decision Record (ADR) approved in `/docs/`.

### Framework and Library Usage Rules
- Backend code MUST follow Laravel conventions: Eloquent ORM for data access, migrations for schema changes, Form Requests for validation, Policies/Gates for authorization, and Sanctum or Passport for API authentication.
- Frontend code MUST use functional React components and hooks; class components MUST NOT be introduced.
- Direct SQL outside Eloquent or query builder MUST be limited to migrations, complex reporting, or performance-critical paths that are documented and tested.
- AI provider SDKs MUST be wrapped behind an internal service abstraction; no controller MAY call an AI provider directly.

### Architecture Standards
- The system MUST maintain a clear client-server separation: `/backend` and `/frontend` at repository root.
- The API MUST be versioned under `/api/v1/` until a new major version is ratified.
- Business logic MUST live in domain services, not controllers. Controllers MUST only route, validate, and serialize responses.
- The Template Engine MUST parse PPTX files, extract `{{PLACEHOLDER_NAME}}` tokens, validate template structure, and inject content independently of AI generation.
- File storage MUST use Laravel storage disks configured for local development and S3-compatible object storage in production.

### Versioning and Dependency Management
- API changes MUST follow semantic versioning. Breaking contract changes require a new API version and a migration plan.
- `composer.lock` and `package-lock.json` (or equivalent) MUST be committed. Dependency updates MUST be reviewed for security and license compatibility.
- Environment-specific configuration MUST live in `.env` and be documented in `.env.example`.

### Development Environment Expectations
- Each service MUST run locally via documented steps in `/docs/quickstart.md` or equivalent.
- Code style MUST be enforced with Laravel Pint for PHP and a configured linter/formatter for TypeScript.
- A `.env.example` file MUST exist and contain every environment variable required to run the application.

## 2. Security Requirements

### Authentication and Authorization Principles
- Authentication MUST support email-based registration/login and OAuth (Google) via Laravel Socialite.
- Passwords MUST be hashed with bcrypt or a stronger Laravel-supported algorithm.
- API authentication MUST use token-based guards (Sanctum or Passport). Session sharing across subdomains MUST be explicitly justified.
- Role-based access control MUST be enforced with Laravel Policies and Gates. Admin actions MUST be restricted to users with `is_admin = true`.
- Users MUST only access, modify, or delete their own resources unless explicitly authorized.

### Data Protection Requirements
- All client-server communication MUST use HTTPS/TLS in production.
- Sensitive data such as API keys, database credentials, and AI provider tokens MUST be stored in environment variables and encrypted at rest where the framework supports it.
- Personally identifiable information (PII) SHOULD be minimized in AI prompts and MUST be sanitized in logs.
- Database backups MUST be encrypted.

### File Upload Security
- Only approved file types (PPTX for templates, image formats for thumbnails) MAY be accepted. MIME type and extension MUST be validated server-side.
- Uploaded files MUST be stored outside the web root and served through signed or authenticated URLs.
- File size limits MUST be enforced at the application and web server layers.
- Uploaded PPTX files MUST be scanned or sandbox-processed before parsing to reduce supply-chain attack surface.

### AI Data Handling Rules
- AI provider API keys MUST NOT be exposed to the frontend or committed to version control.
- Prompts and responses MUST be logged without PII for debugging and safety review.
- Generated content MUST be validated for missing placeholders, excessive length, unsupported formatting, and inappropriate material before worksheet creation.
- AI outputs MUST NOT be rendered to users without escaping or sanitization appropriate to the output medium.

### Sensitive Information Management
- Secrets MUST NOT appear in source code, logs, error messages, or frontend bundles.
- `.env` files MUST NOT be committed. `.env.example` MUST document every secret key without exposing real values.
- Third-party service credentials MUST be rotated on suspected exposure and reviewed periodically.

### Secure Coding Practices
- All user input MUST be validated through Form Requests or equivalent validators before processing.
- Output MUST be escaped to prevent XSS. Blade or React escaping MUST NOT be disabled without explicit risk acceptance.
- SQL injection MUST be prevented through Eloquent/parameterized queries.
- Rate limiting MUST be applied to authentication, AI generation, and public endpoints.
- Security headers (HSTS, CSP, X-Frame-Options, etc.) MUST be enforced in production.

## 3. Performance and Scalability

### Performance Expectations
- Worksheet generation SHOULD complete within 30 seconds of queue pickup; the synchronous API MUST return immediately and report progress.
- Read-heavy endpoints such as template listing and search SHOULD respond with p95 latency under 200 milliseconds.
- Database queries MUST use eager loading and indexes; N+1 queries MUST NOT reach production.

### Response Time Considerations
- Synchronous endpoints MUST complete quickly; any operation exceeding one second SHOULD be queued.
- The frontend MUST display loading states and progress indicators for queued jobs.
- Status endpoints for queued jobs MUST be lightweight and cacheable.

### Background Processing Requirements
- AI content generation, PDF export, thumbnail generation, and template validation MUST run as queued jobs.
- Queued jobs MUST implement retry logic with exponential backoff and dead-letter handling.
- Job payloads MUST NOT contain secrets or large binary data; pass references to stored files instead.

### Queue Usage
- Redis or a database queue driver MUST be configured for local and production environments.
- Queue workers MUST be horizontally scalable and monitored via Horizon or an equivalent dashboard.
- Failed jobs MUST be reviewable and replayable without data loss.

### Scalability Principles
- The API MUST remain stateless: session state MUST live in Redis or the database, not on local disk.
- File storage MUST use object storage so additional API instances share the same assets.
- Caching MUST be centralized (Redis) to support horizontal scaling.
- Database read replicas or query optimization MUST be considered before introducing complex caching layers.

### Resource Optimization
- Template lists, categories, tags, and popular templates SHOULD be cached with appropriate invalidation.
- Generated files MUST be retained according to a documented retention policy and cleaned up automatically.
- AI token usage SHOULD be optimized through concise, structured prompts and response size limits.

## 4. Code Standards

### Code Organization Rules
- Backend code MUST be organized by domain under `/backend/app` (e.g., `Http/Controllers/Api/V1`, `Services`, `Models`, `Policies`, `Jobs`).
- Frontend code MUST be organized by feature under `/frontend/src` (e.g., `components`, `pages`, `services`, `hooks`).
- Cross-cutting concerns (logging, authentication, HTTP clients) MUST live in shared modules, not duplicated across features.

### Naming Conventions
- PHP classes MUST use `PascalCase`; methods and variables MUST use `camelCase`.
- Database tables and columns MUST use `snake_case`.
- React components MUST use `PascalCase`; hooks MUST start with `use`.
- Files and directories SHOULD use `kebab-case` unless constrained by framework convention.
- RESTful route names MUST be plural nouns (e.g., `/api/v1/templates`, `/api/v1/courses`).

### Documentation Requirements
- Public classes and methods SHOULD include PHPDoc or JSDoc comments.
- API endpoints MUST be documented with OpenAPI/Scribe and kept in sync with implementation.
- Every feature MUST update relevant `/docs/` files or spec documents.
- Complex business logic MUST include inline comments explaining why, not what.

### Clean Code Principles
- Functions and methods SHOULD be small and focused on a single responsibility.
- Code SHOULD follow SOLID principles and avoid tight coupling between layers.
- Magic strings and numbers MUST be extracted to named constants or configuration.
- Dead code, commented-out code, and unused imports MUST be removed before merging.

### Maintainability Expectations
- All configuration MUST be environment-driven; no production values in source code.
- Migrations MUST be reversible where possible and MUST NOT modify data destructively without a backup plan.
- Third-party integrations MUST be wrapped so swapping providers does not require widespread changes.

### Avoided Practices
- Business logic MUST NOT be placed in controllers, middleware, or frontend components.
- God classes and mega-functions MUST be refactored.
- Frontend code MUST NOT store API secrets or perform privileged operations.
- Synchronous waiting for AI or PDF operations MUST NOT be implemented in request handlers.
- Raw user input MUST NOT be interpolated into SQL, shell commands, or prompts.

## 5. Accomplishments and Governance

### Project Decision-Making Principles
- Engineering decisions MUST be guided by this constitution and the documents in `/docs/`.
- New technologies, architectural patterns, or major dependencies REQUIRE an Architecture Decision Record (ADR) added to `/docs/`.
- When trade-offs arise, prefer simplicity, security, and maintainability over short-term speed.

### Documentation as Source of Truth
- `/docs/` contains the source of truth for product goals, architecture, schema, AI workflows, and technical decisions.
- Feature specifications in `/specs/` MUST align with `/docs/` and this constitution.
- The constitution supersedes ad-hoc conventions; conflicts MUST be resolved by amending the constitution.

### Change Management
- Schema changes MUST be implemented through migrations with rollback plans.
- Breaking API changes MUST be versioned and communicated with a migration window.
- New features MUST include updated documentation, tests, and environment variable examples before release.

### Architectural Consistency
- All code MUST conform to the approved stack in Section 1 unless an explicit exception is granted.
- Code reviews MUST verify that new code follows the architecture, naming, and security standards defined here.
- Reusable services and components MUST be favored over one-off implementations.

### Feature Approval Criteria
- A feature MUST have an approved spec with independently testable user stories.
- Security, performance, and accessibility impacts MUST be considered before implementation.
- Features MUST include appropriate tests, logging, and error handling.
- P1 features MUST be demonstrable end-to-end before additional features are started.

### Compliance and Traceability
- Requirements MUST be traceable to tests, migrations, and implementation code.
- Administrative and security-sensitive actions MUST be logged with actor, timestamp, and outcome.
- Git history MUST be clean enough to identify why changes were made and which requirements they satisfy.

## 6. Testing Policy

### Required Testing Levels
- **Unit tests** MUST cover services, utilities, validators, and domain logic.
- **Integration tests** MUST cover API endpoints, database interactions, and queue jobs.
- **Contract tests** MUST cover AI provider integrations and external service boundaries.
- **End-to-end tests** SHOULD cover critical user paths such as login, worksheet generation, and PDF download.

### Unit/Integration/End-to-End Expectations
- Unit tests MUST run in isolation without external services.
- Integration tests MUST use a dedicated test database and reset state between runs.
- End-to-end tests MUST exercise the full stack through the UI or public APIs.
- Test data MUST be created through factories or seeders, not production data.

### Minimum Quality Standards
- Backend service and domain logic SHOULD maintain at least 80% code coverage.
- All P1 user stories MUST have automated tests.
- No failing tests MAY be merged into the main branch.
- Flaky tests MUST be fixed or removed promptly.

### CI/CD Validation Requirements
- Continuous integration MUST run linting (Pint, TypeScript linter), unit tests, integration tests, and build checks on every pull request.
- Security scans and dependency audits SHOULD run in CI.
- Deployment pipelines MUST require passing CI checks and code review approval.

### Regression Prevention
- Every bug fix MUST include a regression test that fails before the fix and passes after it.
- Releases MUST include a smoke test of critical paths.
- Breaking changes MUST include migration tests and backward-compatibility verification where applicable.

## Governance

This constitution is the highest engineering authority for TeachCraft. All contributors, specs, and code changes MUST comply with it.

- Amendments MUST be proposed as changes to `.specify/memory/constitution.md`, reviewed, and approved before taking effect.
- Versioning follows Semantic Versioning: MAJOR for incompatible principle changes or removals, MINOR for new principles or materially expanded guidance, PATCH for clarifications and wording fixes.
- A compliance review SHOULD be performed at least quarterly, or whenever a principle is amended.
- Disputes about interpretation MUST be resolved by referring to `/docs/` and this constitution; unresolved disputes require an ADR.

**Version**: 1.0.0 | **Ratified**: 2026-06-29 | **Last Amended**: 2026-06-29
