# Worksheet Generations API Contract

**Base path**: `/api/v1/generations`

Authentication required for all endpoints.

## POST /

Request generation of a customized worksheet.

**Request body**:
```json
{
  "template_id": 1,
  "course_id": 1,
  "template_version_id": null,
  "additional_instructions": "string (optional, max 2000)"
}
```

**Response 202 Accepted**:
```json
{
  "data": {
    "job_id": "uuid",
    "status": "queued",
    "status_url": "/api/v1/generations/jobs/uuid"
  }
}
```

**Response 422 Unprocessable Entity** if the user has exceeded their generation usage quota.

## GET /jobs/{jobId}

Poll the status of a generation job.

**Response 200 OK (queued)**:
```json
{
  "data": {
    "job_id": "uuid",
    "status": "queued"
  }
}
```

**Response 200 OK (processing)**:
```json
{
  "data": {
    "job_id": "uuid",
    "status": "processing"
  }
}
```

**Response 200 OK (completed)**:
```json
{
  "data": {
    "job_id": "uuid",
    "status": "completed",
    "generation_id": 1,
    "content": {
      "WORKSHEET_TITLE": "Amazing Animals",
      "READING_TEXT": "...",
      "QUESTION_1": "..."
    }
  }
}
```

**Response 200 OK (failed)**:
```json
{
  "data": {
    "job_id": "uuid",
    "status": "failed",
    "error": "Content validation failed: missing placeholder QUESTION_2."
  }
}
```

## GET /

List saved worksheet generations for the authenticated user.

**Response 200 OK**:
```json
{
  "data": [
    {
      "id": 1,
      "template": { "id": 1, "title": "Amazing Animals Worksheet" },
      "course": { "id": 1, "name": "English 1" },
      "created_at": "2026-06-30T12:00:00Z"
    }
  ]
}
```

## GET /{id}

Retrieve a single saved generation.

**Response 200 OK**:
```json
{
  "data": {
    "id": 1,
    "template": { "id": 1, "title": "Amazing Animals Worksheet" },
    "course": { "id": 1, "name": "English 1" },
    "content": { "WORKSHEET_TITLE": "...", "READING_TEXT": "..." },
    "created_at": "2026-06-30T12:00:00Z"
  }
}
```

## POST /{id}/download

Request download of a completed worksheet as PDF.

**Request body**:
```json
{
  "format": "pdf"
}
```

**Response 202 Accepted**:
```json
{
  "data": {
    "job_id": "uuid",
    "status": "queued",
    "status_url": "/api/v1/generations/jobs/uuid"
  }
}
```

## GET /jobs/{jobId}/download

Poll download job status and retrieve the file URL when complete.

**Response 200 OK (completed)**:
```json
{
  "data": {
    "job_id": "uuid",
    "status": "completed",
    "download_url": "https://storage.example.com/signed-url",
    "expires_at": "2026-06-30T13:00:00Z"
  }
}
```

**Response 422 Unprocessable Entity** if the user has exceeded their download usage quota.
