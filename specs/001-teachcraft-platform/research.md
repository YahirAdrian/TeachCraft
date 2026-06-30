# Research Notes: TeachCraft Core Platform

**Date**: 2026-06-30
**Feature**: [spec.md](spec.md)
**Plan**: [plan.md](plan.md)

This document consolidates technology and design decisions for the TeachCraft core platform. Most choices are prescribed by the project constitution and existing repository state; remaining choices are justified below.

---

## Decision: Backend Framework — Laravel

**Rationale**: The constitution mandates Laravel/PHP for the backend. The repository already contains a Laravel installation under `/backend`, so continuing with Laravel avoids rework and preserves existing conventions.

**Alternatives considered**: None (constitution-locked).

---

## Decision: Frontend Stack — React + TypeScript + Tailwind CSS + React Query + React Router

**Rationale**: The constitution mandates this exact frontend stack. TypeScript improves maintainability for a multi-contributor project; Tailwind enables rapid UI iteration; React Query handles server-state caching for the template library and generation status polling; React Router manages client-side navigation.

**Alternatives considered**: None (constitution-locked).

---

## Decision: Primary Database — MySQL

**Rationale**: Constitution mandates MySQL. The relational model (users, courses, templates, generations, likes, comments) maps naturally to a relational database. Laravel's Eloquent ORM and migration tooling are optimized for MySQL.

**Alternatives considered**: None (constitution-locked).

---

## Decision: Queue and Cache — Redis

**Rationale**: The constitution requires Redis for queues and cache. Redis supports Laravel's queue driver and cache store with a single infrastructure component, simplifying local development and operations. It also enables horizontal scaling of queue workers.

**Alternatives considered**: Database queue driver for local development only; Redis remains the production target per constitution.

---

## Decision: File Storage — S3-Compatible Object Storage

**Rationale**: Object storage is required by the constitution for horizontal scaling. Uploaded templates, thumbnails, and generated files must be accessible from any API instance. A Laravel storage disk abstraction allows local disk in development and S3-compatible storage in production.

**Alternatives considered**: Local disk only — rejected because it prevents horizontal scaling and shared access across workers.

---

## Decision: Template Format — PPTX

**Rationale**: The project documentation specifies PPTX as the template format. Teachers and contributors already create materials in presentation software, so PPTX is a natural authoring format. Placeholders are detected using `{{PLACEHOLDER_NAME}}` tokens inside the PPTX.

**Alternatives considered**: Custom JSON/YAML template format — rejected because it would force contributors to learn a new authoring tool and lose WYSIWYG layout capabilities.

---

## Decision: PPTX Parsing — PHP Library

**Rationale**: A PHP library is required because the user explicitly requested that PDF conversion be performed using PHP libraries. A PHP-native PPTX parser keeps processing within the backend runtime, avoids shelling out to external tools, and integrates cleanly with Laravel jobs. Candidate libraries include PhpPresentation (read/write Office documents) or custom ZIP/XML parsing for simple placeholder replacement.

**Alternatives considered**: Python/python-pptx via subprocess — rejected because it introduces a second runtime and conflicts with the PHP-only PDF conversion constraint. LibreOffice headless — rejected because it is an external process, not a PHP library.

---

## Decision: PDF Conversion — PHP Library from PPTX

**Rationale**: The user explicitly requested that PDF transformation be done using PHP libraries rather than external services or tools. The backend will use a PHP library capable of loading the generated PPTX and rendering it to PDF.

**Alternatives considered**: Cloud PDF conversion services — rejected per user instruction. LibreOffice/Aspose headless — rejected because they are not PHP libraries. Browser-based PDF generation from HTML — rejected because it bypasses the PPTX template workflow.

---

## Decision: AI Provider — OpenAI

**Rationale**: The platform will use OpenAI as the consolidated AI provider for worksheet content generation. OpenAI's chat completion models with JSON mode provide reliable structured output suitable for placeholder-value generation. A service abstraction still wraps the provider so future migrations do not require controller changes.

**Alternatives considered**: Anthropic or multiple providers — rejected to simplify operations, prompts, testing, and cost tracking during initial development. Provider swap remains possible through the existing abstraction layer.

---

## Decision: Asynchronous Processing for AI Generation and PDF Export

**Rationale**: AI calls and PDF conversion are long-running and unpredictable. The constitution mandates queue workers for heavy work. Synchronous endpoints will enqueue jobs and return job identifiers; the frontend polls a status endpoint.

**Alternatives considered**: Synchronous request handling — rejected because it blocks web workers, risks timeouts, and violates the constitution.

---

## Decision: Authentication — Email/Password + OAuth (Google)

**Rationale**: The constitution mandates email-based registration/login and OAuth via Laravel Socialite. Token-based API authentication (Sanctum or Passport) is also required for stateless API access.

**Alternatives considered**: Session-only authentication — rejected because it complicates horizontal scaling and does not satisfy the token-based API requirement.

---

## Decision: Testing Strategy

**Rationale**: The constitution requires unit, integration, contract, and end-to-end tests. Backend unit tests cover services/validators; integration tests cover API endpoints and database interactions; contract tests cover AI provider abstraction boundaries; end-to-end tests cover login, template browsing, worksheet generation, and PDF download.

**Alternatives considered**: Manual QA only — rejected by constitution testing policy.

---

## Open Research Items

No unresolved technical unknowns remain. All major technology choices are locked by the constitution or user instruction. Implementation-specific library selection (exact PHP PPTX/PDF package) will be deferred to the implementation phase and recorded as an Architecture Decision Record (ADR) if it introduces a new dependency not already covered by the constitution.
