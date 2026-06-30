# Courses API Contract

**Base path**: `/api/v1/courses`

Authentication required for all endpoints.

## GET /

List courses for the authenticated teacher.

**Response 200 OK**:
```json
{
  "data": [
    {
      "id": 1,
      "name": "English 1",
      "description": "Introductory English course",
      "edu_level": "middle",
      "cefr_level": "A1",
      "n_students": 28,
      "age_min": 12,
      "age_max": 14,
      "is_default": true
    }
  ]
}
```

## POST /

Create a new course.

**Request body**:
```json
{
  "name": "string (required)",
  "description": "string (nullable)",
  "edu_level": "string (required, enum: kinder|elementary|middle|high|college|other)",
  "cefr_level": "string (required, enum: A1|A2|B1|B2|C1|C2)",
  "n_students": "integer (required, min 1)",
  "age_min": "integer (required, min 0)",
  "age_max": "integer (required, >= age_min)"
}
```

**Response 201 Created**:
```json
{
  "data": {
    "id": 1,
    "name": "English 1",
    "description": "Introductory English course",
    "edu_level": "middle",
    "cefr_level": "A1",
    "n_students": 28,
    "age_min": 12,
    "age_max": 14,
    "is_default": false
  }
}
```

## GET /{id}

Retrieve a single course.

**Response 200 OK**:
```json
{
  "data": { "id": 1, "name": "English 1", ... }
}
```

**Response 404 Not Found** if the course does not belong to the user.

## PATCH /{id}

Update a course.

**Request body**: Same fields as POST, all optional.

**Response 200 OK**:
```json
{
  "data": { "id": 1, "name": "Updated name", ... }
}
```

## DELETE /{id}

Delete a course.

**Response 204 No Content**

## POST /{id}/default

Mark a course as the default course for the authenticated user.

**Response 200 OK**:
```json
{
  "data": { "id": 1, "is_default": true, ... }
}
```
