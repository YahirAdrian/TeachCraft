# Authentication API Contract

**Base path**: `/api/v1/auth`

## POST /register

Register a new user with email and password.

**Request body**:
```json
{
  "name": "string (required)",
  "email": "string (required, valid email)",
  "password": "string (required, min 8 characters)",
  "password_confirmation": "string (required)"
}
```

**Response 201 Created**:
```json
{
  "user": {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "teacher",
    "is_admin": false
  },
  "token": "string"
}
```

**Response 422 Unprocessable Entity**:
```json
{
  "message": "The given data was invalid.",
  "errors": {
    "email": ["The email has already been taken."]
  }
}
```

## POST /login

Authenticate an existing user.

**Request body**:
```json
{
  "email": "string (required)",
  "password": "string (required)"
}
```

**Response 200 OK**:
```json
{
  "user": { "id": 1, "name": "Jane Doe", "email": "jane@example.com", "role": "teacher", "is_admin": false },
  "token": "string"
}
```

**Response 401 Unauthorized**:
```json
{
  "message": "Invalid credentials."
}
```

## POST /logout

Revoke the current API token.

**Headers**: `Authorization: Bearer {token}`

**Response 204 No Content**

## POST /password/forgot

Request a password reset link.

**Request body**:
```json
{
  "email": "string (required)"
}
```

**Response 200 OK**:
```json
{
  "message": "If the email exists, a reset link has been sent."
}
```

## POST /password/reset

Reset password using a token.

**Request body**:
```json
{
  "email": "string (required)",
  "token": "string (required)",
  "password": "string (required, min 8)",
  "password_confirmation": "string (required)"
}
```

**Response 200 OK**:
```json
{
  "message": "Password reset successfully."
}
```

## GET /oauth/{provider}/redirect

Initiate OAuth login/registration.

**Path parameter**: `provider` — e.g., `google`

**Response 302 Redirect** to provider authorization URL.

## GET /oauth/{provider}/callback

Handle OAuth provider callback.

**Response 200 OK**:
```json
{
  "user": { "id": 1, "name": "Jane Doe", "email": "jane@example.com", "role": "teacher", "is_admin": false },
  "token": "string"
}
```
