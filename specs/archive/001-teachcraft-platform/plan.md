# Implementation Plan: TeachCraft Core Platform

**Branch**: `[001-teachcraft-platform]` | **Date**: 2026-06-30 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-teachcraft-platform/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

TeachCraft is a web platform where English teachers discover worksheet templates, customize them with AI-generated educational content aligned to course context, and download print-ready PDFs. The implementation uses a Laravel API backend, React/TypeScript frontend, MySQL datastore, Redis queues/cache, and object storage for files. Long-running operations (AI generation, PDF conversion) are processed asynchronously through queue workers.

## Technical Context

**Language/Version**: PHP 8.3+ (Laravel 13), TypeScript 5+ (React 18)

**Primary Dependencies**: Laravel (backend framework), React (UI), Tailwind CSS (styling), React Query (server state), React Router (routing), MySQL (database), Redis (queues/cache), OpenAI SDK, PPTX parsing library, PDF conversion library

**Storage**: MySQL for relational data, Redis for cache/queue state, S3-compatible object storage for template files, thumbnails, and generated files

**Testing**: PHPUnit/Pest for backend, Jest/Vitest for frontend unit tests, Playwright for end-to-end critical paths

**Target Platform**: Modern web browsers; desktop-first, mobile responsive where practical

**Project Type**: web-service

**Performance Goals**: p95 latency under 200ms for template listing/search endpoints; worksheet generation completes within 30 seconds of queue pickup

**Constraints**: AI content generation and PDF conversion MUST be asynchronous; WCAG 2.1 AA accessibility compliance; templates uploaded in PPTX format

**Scale/Scope**: Support thousands of concurrent users; queue workers scale horizontally; object storage shared across API instances

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Gates are determined by `.specify/memory/constitution.md` (the TeachCraft Constitution). Plans MUST verify alignment with Tech Standards, Security Requirements, Performance and Scalability, Code Standards, and Testing Policy before implementation begins.

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Separation of Content and Design | PASS | Template Engine handles placeholder extraction/injection; AI service produces content mappings; controllers do not mix concerns. |
| II. API-First, Stateless Backend | PASS | Laravel API is the single source of truth; React frontend consumes APIs; stateless services enable horizontal scaling. |
| III. Asynchronous Processing for Heavy Work | PASS | AI generation, PDF export, thumbnail generation, and template validation run as queued jobs. |
| IV. Security and Privacy by Default | PASS | Auth via Sanctum/Passport, input validation via Form Requests, file uploads validated and stored outside web root, secrets in environment variables. |
| V. Observable, Tested, Maintainable Code | PASS | PHPUnit/Pest backend tests, Jest/Vitest frontend tests, structured logging, error tracking, and health endpoints planned. |
| Approved Technology Stack | PASS | Laravel, PHP, MySQL, React, TypeScript, Tailwind, Redis, S3-compatible storage — no new runtime languages or databases introduced. |
| Framework and Library Usage Rules | PASS | Eloquent ORM, migrations, Form Requests, Policies/Gates, Sanctum/Passport; admin actions gated by `is_admin = true`; AI provider wrapped behind service abstraction. |
| Architecture Standards | PASS | `/backend` and `/frontend` separation, API versioned under `/api/v1/`, domain services hold business logic. |
| File Upload Security | PASS | PPTX and image formats validated by MIME/extension, stored outside web root, served via authenticated URLs. |
| AI Data Handling Rules | PASS | API keys in environment variables, prompts/responses logged without PII, generated content validated before worksheet creation. |
| Performance and Scalability | PASS | Queue workers, eager loading/indexes, centralized Redis cache, object storage, stateless API. |
| Testing Policy | PASS | Unit, integration, contract, and end-to-end tests required; factories/seeders for test data. |

**Gate Result**: PASS — no violations requiring justification.

## Project Structure

### Documentation (this feature)

```text
specs/001-teachcraft-platform/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/V1/
│   │   ├── Requests/
│   │   └── Resources/
│   ├── Models/
│   ├── Services/
│   │   ├── Ai/
│   │   ├── Template/
│   │   ├── Pdf/
│   │   └── Worksheet/
│   ├── Jobs/
│   ├── Policies/
│   └── Providers/
├── database/
│   ├── migrations/
│   └── seeders/
├── routes/
│   └── api.php
└── tests/
    ├── Feature/
    └── Unit/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── services/
│   └── types/
└── tests/
```

**Structure Decision**: The repository already contains a Laravel backend at `/backend`. The frontend at `/frontend` is empty and will be initialized as a React/TypeScript/Vite project. The backend follows Laravel conventions with domain services, API versioning, and test directories. Business logic lives in `app/Services` rather than controllers.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations identified. Complexity table left empty.
