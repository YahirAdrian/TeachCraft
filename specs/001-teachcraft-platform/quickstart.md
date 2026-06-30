# Quickstart Validation Guide: TeachCraft Core Platform

**Feature**: [spec.md](spec.md)
**Plan**: [plan.md](plan.md)
**Data Model**: [data-model.md](data-model.md)
**API Contracts**: [contracts/](contracts/)

This guide documents how to validate that the core platform works end-to-end once implemented. It assumes the backend, frontend, database, Redis, and object storage are running and configured.

---

## Prerequisites

- PHP 8.3+ with required extensions
- Composer
- Node.js 20+ and npm/pnpm/yarn
- MySQL server
- Redis server
- S3-compatible object storage (or local storage disk for development)
- OpenAI API key
- OAuth provider credentials (for Google login validation)

---

## 1. Environment Setup

1. Copy environment files:
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

2. Configure database, Redis, object storage, OpenAI, and OAuth credentials in `backend/.env`.

3. Install backend dependencies and run migrations:
   ```bash
   cd backend
   composer install
   php artisan migrate
   php artisan db:seed
   ```

4. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

5. Start queue worker:
   ```bash
   cd backend
   php artisan queue:work
   ```

6. Start development servers:
   ```bash
   cd backend && php artisan serve
   cd frontend && npm run dev
   ```

---

## 2. Validate Authentication

### Email Registration

```bash
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Teacher","email":"teacher@example.com","password":"password123","password_confirmation":"password123"}'
```

**Expected outcome**: 201 Created with user object and API token.

### Login

```bash
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"teacher@example.com","password":"password123"}'
```

**Expected outcome**: 200 OK with user object and API token.

### OAuth (Google)

1. Visit `http://localhost:8000/api/v1/auth/google/redirect` in a browser.
2. Complete OAuth flow.
3. **Expected outcome**: Callback returns user object and API token.

---

## 3. Validate Course Management

### Create a Course

```bash
curl -X POST http://localhost:8000/api/v1/courses \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name":"English 1","edu_level":"middle","cefr_level":"A1","n_students":28,"age_min":12,"age_max":14}'
```

**Expected outcome**: 201 Created with course object including `id`.

### List Courses

```bash
curl http://localhost:8000/api/v1/courses \
  -H "Authorization: Bearer {token}"
```

**Expected outcome**: 200 OK with list containing the created course.

---

## 4. Validate Template Library

### List Templates

```bash
curl "http://localhost:8000/api/v1/templates?search=animals"
```

**Expected outcome**: 200 OK with paginated template list.

### Upload a Template

Create a PPTX file with placeholders like `{{WORKSHEET_TITLE}}` and `{{READING_TEXT}}`, then upload:

```bash
curl -X POST http://localhost:8000/api/v1/templates \
  -H "Authorization: Bearer {token}" \
  -F "file=@/path/to/template.pptx" \
  -F "title=Amazing Animals" \
  -F "tags[]=animals" \
  -F "tags[]=reading"
```

**Expected outcome**: 201 Created with extracted placeholders and `status: published`.

### View Template Details

```bash
curl http://localhost:8000/api/v1/templates/amazing-animals
```

**Expected outcome**: 200 OK with template metadata, placeholders, and versions.

---

## 5. Validate Worksheet Generation

### Request Generation

```bash
curl -X POST http://localhost:8000/api/v1/generations \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"template_id":1,"course_id":1,"additional_instructions":"Use animals topic with present simple."}'
```

**Expected outcome**: 202 Accepted with `job_id` and `status_url`.

### Poll Job Status

```bash
curl http://localhost:8000/api/v1/generations/jobs/{job_id} \
  -H "Authorization: Bearer {token}"
```

**Expected outcome**: Status transitions from `queued` → `processing` → `completed` with generated content mapping.

### Save Generation

The generation record should be retrievable from:

```bash
curl http://localhost:8000/api/v1/generations \
  -H "Authorization: Bearer {token}"
```

**Expected outcome**: 200 OK listing saved generations.

---

## 6. Validate PDF Download

### Request PDF

```bash
curl -X POST http://localhost:8000/api/v1/generations/1/download \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"format":"pdf"}'
```

**Expected outcome**: 202 Accepted with `job_id`.

### Poll Download Job

```bash
curl http://localhost:8000/api/v1/generations/jobs/{job_id}/download \
  -H "Authorization: Bearer {token}"
```

**Expected outcome**: Status `completed` with a signed `download_url`.

### Download File

```bash
curl -o worksheet.pdf "{download_url}"
```

**Expected outcome**: A valid PDF file is saved locally.

---

## 7. Validate Community Features

### Bookmark a Template

```bash
curl -X POST http://localhost:8000/api/v1/templates/1/bookmark \
  -H "Authorization: Bearer {token}"
```

**Expected outcome**: 200 OK with `is_bookmarked: true`.

### Like a Template

```bash
curl -X POST http://localhost:8000/api/v1/templates/1/like \
  -H "Authorization: Bearer {token}"
```

**Expected outcome**: 200 OK with `is_liked: true` and incremented `likes_count`.

### Comment on a Template

```bash
curl -X POST http://localhost:8000/api/v1/templates/1/comments \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"comment":"Great template!"}'
```

**Expected outcome**: 201 Created with the new comment.

---

## 8. Validate Quotas

1. Generate worksheets until the hobby plan limit is reached.
2. Attempt one more generation.

**Expected outcome**: 422 Unprocessable Entity with a quota-exceeded message.

---

## Notes

- All long-running operations (generation, PDF export) return job identifiers and should be validated via polling or WebSocket/SSE updates if implemented.
- Object storage URLs should be signed and time-limited.
- Error responses should include actionable messages without exposing sensitive internals.
