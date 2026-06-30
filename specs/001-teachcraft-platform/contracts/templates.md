# Templates API Contract

**Base path**: `/api/v1/templates`

Public read endpoints require no authentication. Write endpoints require authentication.

## GET /

List published templates with search and filters.

**Query parameters**:
- `search` (string, optional): keyword search in title/description.
- `category` (string, optional): category slug.
- `tag` (string, optional): tag name.
- `cefr_level` (string, optional): A1-C2.
- `page` (integer, optional): pagination page.
- `per_page` (integer, optional): items per page (max 50).

**Response 200 OK**:
```json
{
  "data": [
    {
      "id": 1,
      "title": "Amazing Animals Worksheet",
      "slug": "amazing-animals-worksheet",
      "description": "A reading comprehension worksheet.",
      "thumbnail_url": "https://...",
      "categories": [{ "id": 1, "name": "Reading" }],
      "tags": [{ "id": 1, "name": "animals" }],
      "likes_count": 42,
      "is_bookmarked": false
    }
  ],
  "meta": {
    "current_page": 1,
    "last_page": 10,
    "per_page": 20,
    "total": 200
  }
}
```

## GET /{slug}

Retrieve template details.

**Response 200 OK**:
```json
{
  "data": {
    "id": 1,
    "title": "Amazing Animals Worksheet",
    "slug": "amazing-animals-worksheet",
    "description": "...",
    "thumbnail_url": "https://...",
    "metadata": {
      "placeholders": ["WORKSHEET_TITLE", "READING_TEXT", "QUESTION_1", "QUESTION_2", "QUESTION_3"]
    },
    "categories": [{ "id": 1, "name": "Reading" }],
    "tags": [{ "id": 1, "name": "animals" }],
    "versions": [
      { "id": 1, "title": "Animals Reading" }
    ],
    "likes_count": 42,
    "comments_count": 5,
    "is_bookmarked": false,
    "is_liked": false
  }
}
```

## POST /

Upload a new template.

**Request body**: `multipart/form-data`
- `file` (file, required): PPTX template file.
- `title` (string, required).
- `description` (string, optional).
- `category_ids` (array of integers, optional).
- `tags` (array of strings, optional).

**Response 201 Created**:
```json
{
  "data": {
    "id": 1,
    "title": "Amazing Animals Worksheet",
    "slug": "amazing-animals-worksheet",
    "thumbnail_url": "https://...",
    "metadata": {
      "placeholders": ["WORKSHEET_TITLE", "READING_TEXT", "QUESTION_1"]
    },
    "status": "published"
  }
}
```

**Response 422 Unprocessable Entity** if the file is invalid or no placeholders are detected.

## POST /{id}/like

Toggle like on a template.

**Response 200 OK**:
```json
{
  "data": { "is_liked": true, "likes_count": 43 }
}
```

## POST /{id}/bookmark

Toggle bookmark on a template.

**Response 200 OK**:
```json
{
  "data": { "is_bookmarked": true }
}
```

## GET /{id}/comments

List comments on a template.

**Response 200 OK**:
```json
{
  "data": [
    {
      "id": 1,
      "user": { "id": 2, "name": "John Smith" },
      "comment": "Great template!",
      "created_at": "2026-06-30T12:00:00Z"
    }
  ]
}
```

## POST /{id}/comments

Add a comment to a template.

**Request body**:
```json
{
  "comment": "string (required, max 1000)"
}
```

**Response 201 Created**.
