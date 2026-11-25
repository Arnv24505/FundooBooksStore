# FundooBooks — Single-process Next.js application

FundooBooks runs as **one Next.js application, one Node.js process, and one public port**. The frontend and backend are separated by code ownership and module boundaries, not by separate servers.

## Architecture

- `src/app/`: Next.js App Router pages and API Route Handlers.
- `src/frontend/` (`components/`, `hooks/`, `services/`, `store/`, plus `lib/` and `types/`): browser-facing UI and API client code.
- `src/backend/`: server-only business logic, authentication, database models, services, validators and operational scripts.
- `src/shared/`: cross-layer contracts and pure utilities used by both frontend and backend.

Browser pages are served by Next.js. Requests to `/api/*` are handled by Route Handlers in the same Next.js process. Route Handlers call backend services directly in-process; no proxy, second server, CORS setup, or internal backend port is required.

**Important:** this is one deployable Next.js application with separate frontend/backend architectural layers. It is not two independently executable Next.js applications. That is the trade-off required for one process and one listening port.

## Requirements

- Node.js 20.9 or newer (recommended: current Node.js LTS)
- npm
- MongoDB instance
- Optional Google OAuth credentials
- Optional SMTP credentials for email delivery

## Setup

```bash
npm install
```

Copy `.env.example` to `.env.local` and set the required values.

Start development:

```bash
npm run dev
```

Open:

- Storefront: http://localhost:3000
- API health: http://localhost:3000/api/health
- API documentation: http://localhost:3000/docs

Production:

```bash
npm run build
npm start
```

Both commands run the same Next.js application. Set `PORT` if you need a different single public port; otherwise Next.js defaults to 3000.

## Environment variables

All secrets are server-side and must remain in `.env.local`. Never prefix secrets with `NEXT_PUBLIC_`.

Required for database-backed features:
- `MONGO_URI` (or `MONGODB_URI`)
- `JWT_SECRET` (at least 32 characters)

Common optional settings:
- `APP_URL` (for OAuth callback and email links; e.g. `http://localhost:3000`)
- `JWT_EXPIRES_IN` (defaults to `7d`)
- `ADMIN_EMAILS` (comma-separated)
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
- `MONGODB_DB_NAME`

Browser-safe settings:
- `NEXT_PUBLIC_API_URL=/api`
- `NEXT_PUBLIC_APP_URL=http://localhost:3000`

Google OAuth callback URL:
`http://localhost:3000/api/auth/google/callback`

## Useful commands

```bash
npm run dev
npm run build
npm start
npm run lint
npm run typecheck
npm test
npm run import:books
npm run refresh:books
npm run make:admin
npm run lighthouse
```

## Security and runtime notes

- JWT signing and database credentials are read only by backend modules on the server.
- Session cookies remain HTTP-only, `SameSite=Lax`, and secure in production.
- The proxy performs lightweight JWT signature checks for page redirects. Every protected API operation must continue to validate the session and authorization against the database in its Route Handler/service.
- Do not move files from `src/backend/` into client components or import backend modules from `"use client"` modules.
- Route Handlers are the security boundary; hiding a page is not authorization.
