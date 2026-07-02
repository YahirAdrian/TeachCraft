# Data Model: Project Foundation

## Entity: User

Represents a person who can access the TeachCraft platform.

### Attributes

| Field | Type | Required | Default | Notes |
|-------|------|----------|---------|-------|
| id | unsigned big integer | yes | auto-increment | Primary key |
| name | string(255) | yes | - | Display name of the user |
| email | string(255) | yes | - | Unique, validated email address |
| email_verified_at | timestamp | no | null | Deferred to a future feature |
| password | string(255) | yes | - | Hashed with bcrypt |
| role | string(50) | yes | teacher | Allowed values: teacher, admin |
| remember_token | string(100) | no | null | Laravel default for session fallback |
| created_at | timestamp | yes | current | Record creation timestamp |
| updated_at | timestamp | yes | current | Record update timestamp |

### Validation Rules

- **name**: required, string, maximum 255 characters.
- **email**: required, valid email format, unique in the `users` table, maximum 255 characters.
- **password**: required, minimum 8 characters, must contain at least one uppercase letter, one lowercase letter, and one number, and must be confirmed (must match a `password_confirmation` field on registration).
- **role**: optional on registration, defaults to `teacher`. Only administrators can assign the `admin` role.

### Relationships

- None for the foundation. Future features may add relationships to worksheets, templates, courses, etc.

### Indexes

- Primary key on `id`.
- Unique index on `email`.
- Index on `role` for efficient filtering of administrators.

## Entity: Role (Conceptual)

The foundation models roles as a scalar value on the `User` entity. A dedicated `roles` table is not required at this stage.

### Known Roles

| Role | Description |
|------|-------------|
| teacher | Default role. Can access protected teacher-facing features once implemented. |
| admin | Elevated role. Can access user management and future administrative features. |

## State Transitions

- **Registration**: A new user record is created with `role = teacher`.
- **Promotion**: An existing user's `role` can be updated from `teacher` to `admin` via a database seeder or artisan command in the foundation; a future administrative interface may be added later.
- **Deletion**: Not in scope for the foundation; future features may define soft-deletion or anonymization rules.

## Future Extensibility

- User profile extensions (avatar, bio, institution) can be added as additional columns or a separate `profiles` table without impacting authentication.
