# Database Schema

## Table: `users`

| Column           | Type        | Constraints                  |
|------------------|-------------|------------------------------|
| id               | bigint (PK) | AUTO_INCREMENT               |
| email            | varchar     | UNIQUE                       |
| name             | varchar     |                              |
| password         | varchar     |                              |
| picture          | varchar     |                              |
| plan             | enum        | `"hobby"`, `"pro"`           |
| edu_preferences  | json        |                              |
| is_admin         | boolean     | DEFAULT `false`              |
| created_at       | timestamp   |                              |
| updated_at       | timestamp   |                              |

## Table: `courses`

| Column       | Type         | Constraints                 |
|--------------|--------------|-----------------------------|
| id           | bigint (PK)  | AUTO_INCREMENT              |
| user_id      | bigint (FK)  | → `users.id`                |
| name         | mediumtext   |                             |
| description  | mediumtext   |                             |
| edu_level    | enum         | `kinder`, `elementary`, `middle`, `high`, `college`, `other` |
| cefr_level   | enum         | `A1`, `A2`, `B1`, `B2`, `C1`, `C2` |
| n_students   | tinyint      |                             |
| age_min      | tinyint      |                             |
| age_max      | tinyint      |                             |
| tech_first   | boolean      |                             |
| print_save   | boolean      |                             |
| created_at   | timestamp    |                             |
| updated_at   | timestamp    |                             |

## Table: `template`

| Column         | Type        | Constraints                 |
|----------------|-------------|-----------------------------|
| id             | bigint (PK) | AUTO_INCREMENT              |
| user_id        | bigint (FK) | → `users.id`                |
| title          | varchar     |                             |
| slug           | varchar     |                             |
| description    | mediumtext  | NULLABLE                    |
| thumbnail_path | varchar     |                             |
| file_path      | varchar     |                             |
| metadata       | json        |                             |
| downloads      | integer     | DEFAULT `0`                 |
| created_at     | timestamp   |                             |
| updated_at     | timestamp   |                             |

## Table: `categories`

| Column      | Type        | Constraints                 |
|-------------|-------------|-----------------------------|
| id          | bigint (PK) | AUTO_INCREMENT              |
| template_id | bigint      |                             |
| name        | bigint (FK) | → `template.id`             |
| created_at  | bigint      |                             |
| updated_at  | bigint      |                             |

## Table: `worksheet_generations`

| Column      | Type        | Constraints                 |
|-------------|-------------|-----------------------------|
| id          | bigint (PK) | AUTO_INCREMENT              |
| user_id     | bigint (FK) | → `users.id`                |
| template_id | bigint (FK) | → `template.id`             |
| course_id   | bigint (FK) | → `courses.id`              |
| content     | json        |                             |
| created_at  | timestamp   |                             |
| updated_at  | timestamp   |                             |

## Table: `likes`

| Column      | Type        | Constraints                 |
|-------------|-------------|-----------------------------|
| id          | bigint (PK) | AUTO_INCREMENT              |
| template_id | bigint (FK) | → `template.id`             |
| user_id     | bigint (FK) | → `users.id`                |

## Table: `comments`

| Column      | Type        | Constraints                 |
|-------------|-------------|-----------------------------|
| id          | bigint (PK) | AUTO_INCREMENT              |
| template_id | bigint (FK) | → `template.id`             |
| user_id     | bigint (FK) | → `users.id`                |
| comment     | text        |                             |

## Table: `bookmarks`

| Column      | Type        | Constraints                 |
|-------------|-------------|-----------------------------|
| id          | bigint (PK) | AUTO_INCREMENT              |
| user_id     | bigint (FK) | → `users.id`                |
| template_id | bigint (FK) | → `template.id`             |

## Table: `tags`

| Column      | Type        | Constraints                 |
|-------------|-------------|-----------------------------|
| id          | bigint (PK) | AUTO_INCREMENT              |
| template_id | bigint (FK) | → `template.id`             |
| name        | varchar     |                             |
| created_at  | timestamp   |                             |
| updated_at  | timestamp   |                             |

## Relationship Diagram

```
users ──< courses
users ──< template
users ──< worksheet_generations
users ──< likes
users ──< comments
users ──< bookmarks
template ──< worksheet_generations
template ──< likes
template ──< comments
template ──< bookmarks
template ──< tags
template ──< categories
courses ──< worksheet_generations
```
