# Quickstart: Project Foundation

This guide describes how to set up and validate the Project Foundation milestone end-to-end.

## Prerequisites

- PHP 8.3 or higher
- Composer
- Node.js 18 or higher
- npm
- MySQL 8.x server running locally
- Git

## 1. Clone and Checkout

```bash
git checkout 001-project-foundation
```

## 2. Backend Setup

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Edit `.env` and set your database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=teachcraft
DB_USERNAME=root
DB_PASSWORD=

FRONTEND_URL=http://localhost:5173
```

Create the database and run migrations with seeders:

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS teachcraft;"
php artisan migrate --seed
```

The seeder creates an initial administrator account as example (This user and password should be changed in production environments):

- Email: `admin@teachcraft.local`
- Password: `AdminPassword123`

Start the backend server:

```bash
php artisan serve --port=8000
```

The API is available at `http://localhost:8000/api/v1`.

## 3. Frontend Setup

```bash
cd ../frontend
npm install
cp .env.example .env
```

The default `VITE_API_BASE_URL` points to `http://localhost:8000/api/v1`.

Start the frontend dev server:

```bash
npm run dev
```

The frontend is available at `http://localhost:5173`.

## 4. Validate End-to-End

### 4.1 Register a New User

1. Open `http://localhost:5173/register`.
2. Fill in name, email, password, and password confirmation. Use a password of at least 8 characters containing at least one uppercase letter, one lowercase letter, and one number.
3. Submit the form.
4. **Expected outcome**: You are redirected to the dashboard and see your name in the header.

### 4.2 Login

1. Log out or open an incognito window.
2. Open `http://localhost:5173/login`.
3. Enter the credentials from registration.
4. **Expected outcome**: You are redirected to the dashboard.

### 4.3 Access Protected Route While Logged Out

1. Clear site data or use an incognito window.
2. Attempt to visit `http://localhost:5173/dashboard`.
3. **Expected outcome**: You are redirected to the login page.

### 4.4 Admin User List

1. Log in with the seeded administrator account.
2. Click **Users** in the header.
3. **Expected outcome**: You see a list of registered users.

### 4.5 Non-Admin Access Denied

1. Log in with a regular teacher account.
2. Attempt to visit `http://localhost:5173/users`.
3. **Expected outcome**: You see an access-denied message or are redirected to the dashboard.

## 5. Run Automated Tests

### Backend

```bash
cd backend
php artisan test
```

**Expected outcome**: All tests pass, including auth registration, login, logout, and admin user listing.

### Frontend

```bash
cd frontend
npm run test
```

**Expected outcome**: Unit tests for auth hooks, layout components, and the API client pass.

## 6. Code Quality

### Backend

```bash
cd backend
vendor/bin/pint
```

### Frontend

```bash
cd frontend
npm run lint
npx prettier --write src tests
```

## 7. Common Issues

- **CORS errors**: Ensure `FRONTEND_URL` in `backend/.env` matches the frontend dev server URL and that `config/cors.php` allows it.
- **Database connection failures**: Verify MySQL is running and the credentials in `.env` are correct.
- **Token not sent**: Confirm the frontend API client attaches the `Authorization: Bearer <token>` header to authenticated requests.

## 8. UI Redesign

The frontend now uses Tailwind CSS 4 with a CSS-first `@theme` block
in `frontend/src/index.css` that mirrors `assets/palette.css`. The
brand assets in `assets/` are mirrored into `frontend/src/assets/`
(Vite-bundleable) and `backend/assets/` (backend-accessible).

To refresh both mirrors, run:

```bash
node frontend/scripts/sync-assets.mjs
```

For the redesigned pages, design-system primitives, layouts, contracts,
and end-to-end validation steps, see
[`specs/003-ui-redesign/quickstart.md`](../specs/003-ui-redesign/quickstart.md)
and the contracts in
[`specs/003-ui-redesign/contracts/`](../specs/003-ui-redesign/contracts/).
