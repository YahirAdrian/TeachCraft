# Research: Project Foundation

## Overview

This document records the technical decisions made while planning the Project Foundation feature. No unresolved clarifications remain from the specification; research focused on selecting approaches that align with the TeachCraft constitution, approved technology stack, and future extensibility requirements.

## Decisions

### Decision 1: Use Laravel Sanctum for API Authentication

- **Decision**: Use Laravel Sanctum to issue personal access tokens for API authentication.
- **Rationale**: Sanctum is the standard Laravel package for SPA and mobile API token authentication. It integrates cleanly with Laravel's auth guards, supports token abilities (scopes), and keeps the backend stateless. Passport is heavier and more suitable for full OAuth2 server implementations, which are out of scope.
- **Alternatives considered**:
  - Laravel Passport: Rejected because it adds OAuth2 server complexity not needed for email/password foundation.
  - JWT (tymon/jwt-auth): Rejected because Sanctum is officially maintained by Laravel and aligns with the constitution's recommendation to use Sanctum or Passport.

### Decision 2: Use a Single `role` Column on the Users Table

- **Decision**: Add a `role` string/enum column to the `users` table with values `teacher` (default) and `admin`.
- **Rationale**: The foundation only needs two roles. A dedicated column is the simplest approach that satisfies the requirement and avoids premature abstraction. Future roles can be added by expanding the allowed values or migrating to a separate roles table when the permission model becomes more complex.
- **Alternatives considered**:
  - Separate `roles` and `role_user` tables: Rejected because it adds unnecessary complexity for only two roles.
  - Boolean `is_admin`: Rejected because it does not scale to future roles (e.g., contributor, reviewer) and the constitution explicitly references role-based access control.

### Decision 3: Initialize Frontend with Vite + React + TypeScript

- **Decision**: Use Vite as the build tool for the React TypeScript frontend.
- **Rationale**: Vite provides fast development, native TypeScript support, and a modern plugin ecosystem. It pairs well with React Router and Tailwind CSS. The existing `/frontend` directory is empty, so a fresh Vite project is the cleanest starting point.
- **Alternatives considered**:
  - Next.js: Rejected because the architecture specifies a separate React SPA consuming a Laravel API. Next.js would introduce server-side rendering and a Node runtime, complicating the approved stack.
  - Create React App: Rejected because it is deprecated and slower than Vite.

### Decision 4: Use React Router for Client-Side Routing

- **Decision**: Use React Router v6 for navigation between public and protected pages.
- **Rationale**: React Router is the approved routing library in the constitution and is the de facto standard for React SPAs.
- **Alternatives considered**: None; React Router is mandated by the approved stack.

### Decision 5: Use TanStack Query (React Query) for API State Management

- **Decision**: Use TanStack Query for server-state management on the frontend.
- **Rationale**: TanStack Query simplifies caching, background refetching, loading/error states, and token-based auth headers. It is listed in the approved stack.
- **Alternatives considered**:
  - Redux Toolkit + RTK Query: Rejected because it adds more boilerplate than necessary for the foundation.
  - Plain fetch with context: Rejected because TanStack Query provides better caching and error handling with less custom code.

### Decision 6: MySQL as the Primary Database

- **Decision**: Use MySQL 8.x as the relational database.
- **Rationale**: MySQL is the approved database in the constitution and is already referenced in the architecture. The existing Laravel project can be configured to connect to MySQL with minimal changes.
- **Alternatives considered**: None; MySQL is mandated by the approved stack.

### Decision 7: Pest or PHPUnit for Backend Testing

- **Decision**: Use PHPUnit for backend tests, matching the existing Laravel project setup.
- **Rationale**: Laravel ships with PHPUnit by default and the existing `phpunit.xml` is already present. Pest is a promising alternative but would add an extra dependency. PHPUnit is sufficient for unit and feature tests.
- **Alternatives considered**:
  - Pest: Rejected to avoid adding unnecessary dependencies to the foundation.

### Decision 8: Stateless Backend with Token Storage in Database

- **Decision**: Store Sanctum access tokens in the database and keep the API stateless.
- **Rationale**: This satisfies the constitution's API-first, stateless backend principle and allows horizontal scaling behind a load balancer. Tokens are validated against the database on each request.
- **Alternatives considered**:
  - Stateful session auth: Rejected because it complicates horizontal scaling and session sharing.
  - JWT self-contained tokens: Rejected because token revocation and expiration management are simpler with database-backed tokens.

## Open Questions Resolved

- **Authentication mechanism**: Email/password with Sanctum tokens for the foundation; OAuth deferred.
- **Role modeling**: Single `role` column on `users` table.
- **Frontend build tool**: Vite + React + TypeScript.
- **API client state management**: TanStack Query.
- **Testing frameworks**: PHPUnit (backend), Vitest (frontend unit), Playwright or Cypress (frontend E2E).

## Assumptions Validated

- The existing `/backend` Laravel project is functional and can be extended.
- The `/frontend` directory is empty and suitable for a fresh Vite project.
- Redis is not required for the foundation; database-backed queues and cache can be used locally if needed.
- HTTPS will be enforced in production via reverse proxy or web server configuration.
