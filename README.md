# Testify360

Backend API for **Testify360**, a food chain platform with branch management, menu ordering, and customer reviews.

## Stack

- Node.js + Express
- MongoDB + Mongoose
- JWT authentication

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
copy .env.example .env
```

3. Update `.env` with your MongoDB URI and JWT secret.

4. Start the server:

```bash
npm run dev
```

The API runs at `http://localhost:3000`.

## API routes

Base URL: `/api/v1`

| Method | Route | Access | Description |
| --- | --- | --- | --- |
| GET | `/health` | Public | Health check |
| POST | `/auth/register` | Public | Create account |
| POST | `/auth/login` | Public | Login |
| GET | `/auth/me` | Auth | Current user profile |
| GET | `/branches` | Public | List branches |
| POST | `/branches` | Admin | Create branch |
| GET | `/menu/categories` | Public | List menu categories |
| GET | `/menu/items` | Public | List menu items |
| POST | `/orders` | Customer | Place order |
| GET | `/orders/mine` | Customer | My orders |
| GET | `/reviews/branch/:branchId` | Public | Branch reviews |

## Roles

- `customer` — place orders and leave reviews
- `manager` — manage menu and branch orders
- `admin` — full platform access

## Project structure

```text
src/
  config/        Database and CORS config
  controllers/   Route handlers
  middleware/    Auth and error handling
  models/        Mongoose schemas
  routes/        Express routes
  utils/         Shared helpers
  app.js         Express app setup
  server.js      Entry point
```
