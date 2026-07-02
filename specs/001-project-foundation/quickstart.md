# Quickstart: Project Foundation

This guide describes how to set up and validate the Project Foundation feature end-to-end.

## Prerequisites

- PHP 8.2 or higher
- Composer
- Node.js 18 or higher
- npm or yarn
- MySQL 8.x server running locally
- Git

## 1. Clone and Checkout

Ensure you are on the feature branch:

```bash
git checkout 001-project-foundation
```

## 2. Backend Setup

### Install Dependencies

```bash
cd backend
composer install
```

### Configure Environment

```bash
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
DB_PASSWORD=secret

FRONTEND_URL=http://localhost:5173
```

### Create Database

```bash
mysql -u root -p -e "CREATE DATABASE teachcraft;"
```

### Run Migrations and Seeders

```bash
php artisan migrate --seed
```

The seeder creates an initial administrator account.

### Start Backend Server

```bash
php artisan serve --port=8000
```

The API will be available at `http://localhost:8000/api/v1`.

## 3. Frontend Setup

### Initialize and Install Dependencies

```bash
cd ../frontend
npm create vite@latest . -- --template react-ts
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install react-router-dom @tanstack/react-query axios
```

### Configure Tailwind

Update `tailwind.config.js` to point to your source files:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Add Tailwind directives to `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Configure API Base URL

Create or update the API client (`src/services/api.ts`) to use:

```ts
const api = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
})
```

### Start Frontend Dev Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`.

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

1. Log in with the seeded administrator account (credentials documented in the seeder output or `database/seeders/AdminUserSeeder.php`).
2. Navigate to the user management page.
3. **Expected outcome**: You see a list of registered users.

### 4.5 Non-Admin Access Denied

1. Log in with a regular teacher account.
2. Attempt to access the user management page.
3. **Expected outcome**: You receive an access-denied message or are redirected.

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

**Expected outcome**: Unit tests for auth hooks, components, and the API client pass.

## 6. Common Issues

- **CORS errors**: Ensure `FRONTEND_URL` in `backend/.env` matches the frontend dev server URL and that the Laravel CORS configuration allows it.
- **Database connection failures**: Verify MySQL is running and the credentials in `.env` are correct.
- **Token not sent**: Confirm the frontend API client attaches the `Authorization: Bearer <token>` header to authenticated requests.
