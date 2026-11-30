# Claim Hub

Claim process system: request → approval → claim → approval → Finance check → paid.

- `backend/` – Laravel 13 API (PHP 8.3, PostgreSQL)
- `frontend/` – React 19 + TypeScript app (Vite, Tailwind CSS)

## Run locally

You need PHP 8.3+, Composer, Node 20+ and PostgreSQL.

Backend:

```bash
cd backend
cp .env.example .env          # set DB_USERNAME and DB_PASSWORD
composer install
php artisan key:generate
createdb claimhub
createdb claimhub_test
php artisan migrate
php artisan serve --port=8010 # http://127.0.0.1:8010
```

Frontend, in a second terminal:

```bash
cd frontend
npm install
npm run dev                   # http://localhost:5173
```

Open http://localhost:5173. The frontend forwards `/api` calls to the backend.

## Tests

```bash
cd backend && php artisan test
cd frontend && npm test -- --run
```
