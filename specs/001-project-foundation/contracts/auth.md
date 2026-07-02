# Contract: Authentication

Base path: `/api/v1/auth`

All requests and responses use `application/json`.

## POST /api/v1/auth/register

Register a new user account.

### Request

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "securePassword123",
  "password_confirmation": "securePassword123"
}
```

### Validation Rules

- `name`: required, string, max 255 characters.
- `email`: required, valid email, unique, max 255 characters.
- `password`: required, min 8 characters, must contain at least one uppercase letter, one lowercase letter, and one number, and must match `password_confirmation`.

### Success Response (201 Created)

```json
{
  "data": {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "teacher",
    "created_at": "2026-07-01T12:00:00Z",
    "updated_at": "2026-07-01T12:00:00Z"
  },
  "token": "1|laravel_sanctum_token_string"
}
```

### Error Response (422 Unprocessable Entity)

```json
{
  "message": "The given data was invalid.",
  "errors": {
    "email": ["The email has already been taken."]
  }
}
```

## POST /api/v1/auth/login

Authenticate an existing user and receive an access token.

### Request

```json
{
  "email": "jane@example.com",
  "password": "securePassword123"
}
```

### Validation Rules

- `email`: required, valid email.
- `password`: required.

### Success Response (200 OK)

```json
{
  "data": {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "teacher"
  },
  "token": "1|laravel_sanctum_token_string"
}
```

### Error Response (401 Unauthorized)

```json
{
  "message": "Invalid login credentials."
}
```

## POST /api/v1/auth/logout

Revoke the current access token. Requires authentication.

### Headers

- `Authorization: Bearer <token>`
- `Accept: application/json`

### Success Response (200 OK)

```json
{
  "message": "Logged out successfully."
}
```

## GET /api/v1/auth/me

Return the currently authenticated user. Requires authentication.

### Headers

- `Authorization: Bearer <token>`
- `Accept: application/json`

### Success Response (200 OK)

```json
{
  "data": {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "teacher"
  }
}
```
