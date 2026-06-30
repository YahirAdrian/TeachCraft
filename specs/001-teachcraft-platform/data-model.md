# Data Model: TeachCraft Core Platform

**Feature**: [spec.md](spec.md)
**Plan**: [plan.md](plan.md)

This document describes the data entities, attributes, relationships, validation rules, and lifecycle rules derived from the feature specification and project documentation.

---

## Entity Overview

| Entity | Description |
|--------|-------------|
| `User` | Registered person with role (teacher or admin), plan, and profile. Teachers may create courses, generate worksheets, and upload templates. |
| `Course` | Teaching context owned by a teacher (proficiency level, education level, age range, student count). |
| `Template` | Reusable worksheet design uploaded by a teacher, including metadata, file paths, and placeholder definitions. |
| `TemplateVersion` | Pre-filled example content created by the uploader for a template. |
| `WorksheetGeneration` | Record of generated placeholder values and metadata for a specific template, course, and user. |
| `Category` | Classification label for templates. |
| `Tag` | Free-form keyword for templates. |
| `Like` | User expression of appreciation for a template. |
| `Comment` | User feedback on a template. |
| `Bookmark` | User-curated list of favorite templates. |

---

## Entity Details

### `User`

Represents a registered platform user.

| Attribute | Type | Constraints | Notes |
|-----------|------|-------------|-------|
| `id` | bigint | Primary key, auto-increment | |
| `email` | varchar | Unique, required | Used for login and notifications. |
| `name` | varchar | Required | Display name. |
| `password` | varchar | Nullable | Required for email-based users; null for OAuth-only users. |
| `picture` | varchar | Nullable | Profile picture URL. |
| `role` | enum | `"teacher"`, `"administrator"` | Teachers can upload templates and generate worksheets. |
| `plan` | enum | `"hobby"`, `"pro"` | Determines usage quotas. |
| `edu_preferences` | json | Nullable | General educational preferences for faster worksheet setup. |
| `oauth_provider` | varchar | Nullable | e.g., `google`, for OAuth users. |
| `oauth_id` | varchar | Nullable, unique per provider | External identity provider user id. |
| `timestamps` | timestamps | | `created_at`, `updated_at`. |

**Validation rules**:
- `email` must be a valid email and unique.
- `role` defaults to `"teacher"`.
- `plan` defaults to `"hobby"`.
- Password, when present, must meet minimum strength policy.

**Relationships**:
- `User` 1→N `Course`
- `User` 1→N `Template`
- `User` 1→N `WorksheetGeneration`
- `User` 1→N `Like`
- `User` 1→N `Comment`
- `User` 1→N `Bookmark`

---

### `Course`

Teaching context used to tailor AI-generated content.

| Attribute | Type | Constraints | Notes |
|-----------|------|-------------|-------|
| `id` | bigint | Primary key | |
| `user_id` | bigint | Foreign key → `users.id` | Owner. |
| `name` | mediumtext | Required | e.g., "English 1". |
| `description` | mediumtext | Nullable | Free-form course description. |
| `edu_level` | enum | `"kinder"`, `"elementary"`, `"middle"`, `"high"`, `"college"`, `"other"` | Education level of students. |
| `cefr_level` | enum | `"A1"`, `"A2"`, `"B1"`, `"B2"`, `"C1"`, `"C2"` | Common European Framework level. |
| `n_students` | tinyint | Required | Number of students in the course. |
| `age_min` | tinyint | Required | Minimum student age. |
| `age_max` | tinyint | Required | Maximum student age. |
| `is_default` | boolean | Default `false` | Marks the course to load by default during generation. |
| `timestamps` | timestamps | | |

**Validation rules**:
- `age_min` must be less than or equal to `age_max`.
- `n_students` must be positive.
- `user_id` must reference an existing teacher.

**Relationships**:
- `Course` N→1 `User`
- `Course` 1→N `WorksheetGeneration`

---

### `Template`

Reusable worksheet design uploaded by a teacher.

| Attribute | Type | Constraints | Notes |
|-----------|------|-------------|-------|
| `id` | bigint | Primary key | |
| `user_id` | bigint | Foreign key → `users.id` | Uploader (teacher). |
| `title` | varchar | Required | Display title. |
| `slug` | varchar | Unique, required | SEO-friendly URL identifier. |
| `description` | mediumtext | Nullable | Long-form description. |
| `thumbnail_path` | varchar | Required | Path/URL to thumbnail image. |
| `file_path` | varchar | Required | Path/URL to the uploaded PPTX file. |
| `metadata` | json | Required | Placeholder definitions, layout hints, etc. |
| `status` | enum | `"published"` | Publication state; immediately published after validation. |
| `downloads` | integer | Default `0` | Download counter for popularity. |
| `timestamps` | timestamps | | |

**Validation rules**:
- `slug` must be unique and URL-safe.
- `file_path` must reference a valid PPTX file.
- `metadata` must include extracted placeholder definitions.

**Relationships**:
- `Template` N→1 `User`
- `Template` 1→N `TemplateVersion`
- `Template` 1→N `WorksheetGeneration`
- `Template` 1→N `Like`
- `Template` 1→N `Comment`
- `Template` 1→N `Bookmark`
- `Template` 1→N `Tag`
- `Template` N→N `Category` (via `category_template` pivot)

**Lifecycle**:
1. Teacher uploads PPTX.
2. System validates file and extracts placeholders.
3. Teacher enters metadata.
4. System publishes immediately after validation passes.

---

### `TemplateVersion`

Pre-filled example content for a template.

| Attribute | Type | Constraints | Notes |
|-----------|------|-------------|-------|
| `id` | bigint | Primary key | |
| `template_id` | bigint | Foreign key → `templates.id` | Parent template. |
| `title` | varchar | Required | Version title, e.g., "Animals Reading". |
| `content` | json | Required | Placeholder-value mapping for the example. |
| `timestamps` | timestamps | | |

**Validation rules**:
- `content` keys must match the parent template's placeholder definitions.
- `template_id` must reference an existing template.

**Relationships**:
- `TemplateVersion` N→1 `Template`

---

### `WorksheetGeneration`

Record of AI-generated or manually customized content for a worksheet.

| Attribute | Type | Constraints | Notes |
|-----------|------|-------------|-------|
| `id` | bigint | Primary key | |
| `user_id` | bigint | Foreign key → `users.id` | Teacher who generated it. |
| `template_id` | bigint | Foreign key → `templates.id` | Source template. |
| `course_id` | bigint | Foreign key → `courses.id` | Course context used. |
| `template_version_id` | bigint | Nullable, foreign key → `template_versions.id` | Optional starting example. |
| `content` | json | Required | Generated placeholder-value mapping. |
| `metadata` | json | Required | Generation parameters, prompt, OpenAI model used. |
| `timestamps` | timestamps | | |

**Validation rules**:
- `content` keys must match the source template's placeholder definitions.
- `user_id`, `template_id`, and `course_id` must reference existing records.
- The user must own the course or be authorized.

**Relationships**:
- `WorksheetGeneration` N→1 `User`
- `WorksheetGeneration` N→1 `Template`
- `WorksheetGeneration` N→1 `Course`
- `WorksheetGeneration` N→1 `TemplateVersion` (optional)

**Lifecycle**:
1. Teacher selects template and course.
2. System queues AI generation job (or uses selected template version).
3. Job validates content and stores the placeholder mapping.
4. Files are regenerated on demand from the stored mapping.

---

### `Category`

Template classification.

| Attribute | Type | Constraints | Notes |
|-----------|------|-------------|-------|
| `id` | bigint | Primary key | |
| `name` | varchar | Unique, required | e.g., "Grammar", "Reading". |
| `timestamps` | timestamps | | |

**Relationships**:
- `Category` N→N `Template` (via `category_template` pivot)

---

### `Tag`

Free-form keyword attached to templates.

| Attribute | Type | Constraints | Notes |
|-----------|------|-------------|-------|
| `id` | bigint | Primary key | |
| `template_id` | bigint | Foreign key → `templates.id` | |
| `name` | varchar | Required | e.g., "present-simple". |
| `timestamps` | timestamps | | |

**Relationships**:
- `Tag` N→1 `Template`

---

### `Like`, `Comment`, `Bookmark`

Community engagement records.

| Entity | Attributes | Constraints |
|--------|------------|-------------|
| `Like` | `id`, `user_id`, `template_id`, `timestamps` | Unique `(user_id, template_id)`. |
| `Comment` | `id`, `user_id`, `template_id`, `comment` (text), `timestamps` | `comment` non-empty. |
| `Bookmark` | `id`, `user_id`, `template_id`, `timestamps` | Unique `(user_id, template_id)`. |

**Relationships**:
- All N→1 `User`
- All N→1 `Template`

---

## Usage Quotas

Quotas are derived from the `User.plan` attribute and tracked against `WorksheetGeneration` (AI generations) and a separate download event log (PDF downloads). Exact numeric limits are a business decision and will be configured in the application layer.

---

## Notes

- The `Template.status` field is included for future state expansion, but the current workflow publishes immediately after validation.
- Final worksheet files (PPTX/PDF) are not stored permanently; they are regenerated on demand from `WorksheetGeneration.content`.
- Slug uniqueness is enforced at the database level to support SEO-friendly URLs.
