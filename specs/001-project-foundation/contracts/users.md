# Contract: Users

Base path: `/api/v1/users`

All requests and responses use `application/json`.
All endpoints require authentication. The list endpoint additionally requires the `admin` role.

## GET /api/v1/users

List registered users. Restricted to administrators.

### Headers

- `Authorization: Bearer <token>`
- `Accept: application/json`

### Success Response (200 OK)

```json
{
  "data": [
    {
      "id": 1,
      "name": "Jane Doe",
      "email": "jane@example.com",
      "role": "teacher",
      "created_at": "2026-07-01T12:00:00Z",
      "updated_at": "2026-07-01T12:00:00Z"
    },
    {
      "id": 2,
      "name": "Admin User",
      "email": "admin@example.com",
      "role": "admin",
      "created_at": "2026-07-01T11:00:00Z",
      "updated_at": "2026-07-01T11:00:00Z"
    }
  ]
}
```

### Error Response (403 Forbidden)

Returned when the authenticated user is not an administrator.

```json
{
  "message": "This action is unauthorized."
}
```

## Data Shape

The user resource exposed by this contract contains the following fields:

| Field | Type | Description |
|-------|------|-------------|
| id | integer | Unique identifier |
| name | string | Display name |
| email | string | Email address |
| role | string | Either `teacher` or `admin` |
| created_at | ISO 8601 string | Account creation timestamp |
| updated_at | ISO 8601 string | Last update timestamp |
