# TeachCraft Backend Roadmap

This roadmap defines the planned implementation phases for the TeachCraft backend. It is derived from the project's product requirements, software architecture, database schema, AI customization flow, and template engine design.

The backend is a **Laravel API** backed by **MySQL**, integrated with AI services, a template processing engine, PDF export, file storage, OAuth, and queue workers.

---

## Phase 1: Foundation & Project Bootstrap

**Goal:** Set up the Laravel application, database layer, deployment baseline, and core infrastructure.

| # | Task | Deliverable | Priority |
|---|------|-------------|----------|
| 1.1 | Initialize Laravel project in `/backend` | Clean Laravel install with PSR-4 namespaces, `.env` configuration, and Composer dependencies | High |
| 1.2 | Configure MySQL connection and migrations baseline | `database/migrations` aligned with the schema in `DATABASE_SCHEMA.md` | High |
| 1.3 | Implement Eloquent models and relationships | Models: `User`, `Course`, `Template`, `Category`, `WorksheetGeneration`, `Like`, `Comment`, `Bookmark`, `Tag` | High |
| 1.4 | Set up routing and API versioning | `routes/api.php` with `/api/v1/` prefix and route files per domain | High |
| 1.5 | Configure Laravel Sanctum / Passport for API authentication | Auth scaffolding and token guard | High |
| 1.6 | Set up request validation layer | Form Request classes for auth, templates, courses, and generations | Medium |
| 1.7 | Configure file storage disks | Local/S3 disks for templates, thumbnails, and generated worksheets | Medium |
| 1.8 | Set up queue workers and Redis (or database driver) | Queue configuration for async AI/PDF jobs | Medium |
| 1.9 | Add CI/CD and linting (Pint, PHPUnit) | GitHub Actions workflow and passing baseline tests | Low |

---

## Phase 2: Authentication & User Management

**Goal:** Provide secure registration, login, profile, and role-based access control for teachers, contributors, and admins.

| # | Task | Deliverable | Priority |
|---|------|-------------|----------|
| 2.1 | Email-based registration and login | `/register`, `/login`, `/logout` endpoints with validation | High |
| 2.2 | OAuth integration (Google) | OAuth callback flow using Laravel Socialite | High |
| 2.3 | Password reset flow | Token-based reset endpoints | Medium |
| 2.4 | User profile CRUD | `/profile` read/update including `edu_preferences` JSON | Medium |
| 2.5 | Role and permission system | `is_admin` flag + policy/gate scaffolding for admin actions | Medium |
| 2.6 | User plan enforcement (hobby / pro) | Plan checks and quotas for generations/downloads | Low |

---

## Phase 3: Course Management

**Goal:** Allow teachers to save course context that feeds AI worksheet generation.

| # | Task | Deliverable | Priority |
|---|------|-------------|----------|
| 3.1 | Course CRUD endpoints | `GET / POST / PATCH / DELETE /api/v1/courses` | High |
| 3.2 | Course validation | CEFR level, age range, student count, education level validation | High |
| 3.3 | Course ownership policies | Users can only manage their own courses | High |
| 3.4 | Default course preference | Endpoint to mark a course as default for faster worksheet generation | Medium |

---

## Phase 4: Template Library

**Goal:** Enable browsing, bookmarking, liking, commenting, and template metadata management.

| # | Task | Deliverable | Priority |
|---|------|-------------|----------|
| 4.1 | Template listing and search | Paginated templates with filters by category, tag, CEFR level, and keyword | High |
| 4.2 | Template detail endpoint | Full metadata, versions, placeholders, like/bookmark counts | High |
| 4.3 | Bookmark management | Toggle and list bookmarks per user | Medium |
| 4.4 | Like and comment endpoints | Like/unlike and comment CRUD on templates | Medium |
| 4.5 | Categories and tags endpoints | Public list of categories and tags | Medium |
| 4.6 | Template popularity and recommendation | Trending / recommended templates (basic scoring) | Low |

---

## Phase 5: Template Upload & Validation (Contributor Flow)

**Goal:** Allow contributors to upload PPTX templates, extract placeholders, and submit them for review.

| # | Task | Deliverable | Priority |
|---|------|-------------|----------|
| 5.1 | PPTX upload endpoint | Secure upload with file type and size validation | High |
| 5.2 | Thumbnail generation | Generate thumbnail from first slide | Medium |
| 5.3 | Placeholder extraction | Parse PPTX and detect `{{PLACEHOLDER_NAME}}` tokens | High |
| 5.4 | Template metadata submission | Title, slug, description, category, tags, versions | High |
| 5.5 | Template validation job | Validate placeholder consistency and file integrity | High |
| 5.6 | Admin review workflow | Admin approve/reject endpoints and status transitions | Medium |
| 5.7 | Slug uniqueness and SEO-friendly URLs | Slug validation and resolution | Medium |

---

## Phase 6: AI Worksheet Generation

**Goal:** Generate structured educational content tailored to a course and inject it into template placeholders.

| # | Task | Deliverable | Priority |
|---|------|-------------|----------|
| 6.1 | AI service abstraction | Provider-agnostic service to call OpenAI / Anthropic / etc. | High |
| 6.2 | Prompt builder | Build prompts from template metadata, course context, and user instructions | High |
| 6.3 | Generation endpoint (async) | Queue AI generation job and return job ID | High |
| 6.4 | Output parser and validator | Parse JSON, validate required placeholders, length, and safety | High |
| 6.5 | Retry and regeneration logic | Fallback/regeneration on invalid or missing outputs | Medium |
| 6.6 | Generation history | Save `worksheet_generations` records with `content` JSON | Medium |
| 6.7 | Rate limiting and usage tracking | Prevent abuse and track generations per user/plan | Medium |

---

## Phase 7: Template Engine & Content Injection

**Goal:** Combine AI-generated content with PPTX templates to produce completed worksheets.

| # | Task | Deliverable | Priority |
|---|------|-------------|----------|
| 7.1 | Placeholder mapping service | Map AI output keys to PPTX placeholders | High |
| 7.2 | PPTX content injection | Replace placeholders and generate completed PPTX | High |
| 7.3 | Template version selection | Allow choosing among creator-provided versions | Medium |
| 7.4 | Manual content override | Allow users to edit content before final generation | Medium |
| 7.5 | Placeholder type extensibility | Support text, lists, tables, and images placeholders | Low |

---

## Phase 8: PDF Export & File Delivery

**Goal:** Convert generated worksheets to print-ready PDFs and deliver them for download or sharing.

| # | Task | Deliverable | Priority |
|---|------|-------------|----------|
| 8.1 | PDF conversion service | Convert generated PPTX to PDF (LibreOffice / Aspose / cloud service) | High |
| 8.2 | Download endpoint | Secure signed URLs for PPTX and PDF downloads | High |
| 8.3 | File storage cleanup | Scheduled cleanup of old/unused generated files | Medium |
| 8.4 | Shareable link generation | Time-limited public share links | Low |

---

## Phase 9: Quality, Security & Performance

**Goal:** Ensure the backend is secure, fast, and scalable.

| # | Task | Deliverable | Priority |
|---|------|-------------|----------|
| 9.1 | API rate limiting | Laravel throttle middleware per route group | High |
| 9.2 | Input sanitization and output escaping | Protection against XSS/SQL injection | High |
| 9.3 | HTTPS enforcement and secure headers | Middleware for TLS and security headers | High |
| 9.4 | Caching layer | Cache template lists, categories, and popular templates | Medium |
| 9.5 | Background job monitoring | Horizon or Laravel queue monitoring dashboard | Medium |
| 9.6 | Logging and error tracking | Structured logs and external error tracker integration | Medium |
| 9.7 | Horizontal scaling readiness | Stateless API, S3 storage, centralized sessions/cache | Low |

---

## Phase 10: Admin & Analytics

**Goal:** Provide administrative tools and insights.

| # | Task | Deliverable | Priority |
|---|------|-------------|----------|
| 10.1 | User admin endpoints | List, suspend, update roles/plans | Medium |
| 10.2 | Template moderation | Review queue, approve/reject, feature templates | Medium |
| 10.3 | Content moderation | Flag and remove inappropriate comments/generations | Medium |
| 10.4 | Usage analytics | Generation counts, popular templates, downloads | Low |
| 10.5 | System health endpoint | `/health` for uptime and dependency checks | Low |

---

## Milestone Summary

| Milestone | Phases | Goal |
|-----------|--------|------|
| **MVP** | 1–3, 4 (browse only), 6 (basic), 7, 8 | Authenticated teachers can browse templates, generate AI worksheets, and download PDFs. |
| **Contributor Release** | 5 | Contributors can upload PPTX templates and admins can publish them. |
| **Community Release** | 4 (full), 10 | Likes, comments, bookmarks, bookmarks, and admin moderation are live. |
| **Scale & Optimize** | 9 | Platform supports thousands of concurrent users with monitoring and caching. |

---

## Definition of Done (per task)

- Code is committed and reviewed.
- Migrations and seeders are included where applicable.
- Feature/API tests pass (PHPUnit + Pest).
- API documentation is updated (OpenAPI/Scribe).
- Environment variables are documented in `.env.example`.
