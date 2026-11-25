# FundooBooks — Option B consolidation report

## Target architecture

- One Next.js App Router application.
- One Node.js process.
- One listening port (default 3000).
- Frontend pages and backend Route Handlers share the same Next.js runtime.
- Backend implementation remains isolated under `src/backend/`.

## Changes

- Consolidated frontend App Router pages, components, hooks, Redux store, client services and public assets into the application root.
- Consolidated all backend Route Handlers under `src/app/api/` and `/docs`.
- Moved backend models, database, authentication, services, validators, types and CLI scripts under `src/backend/`.
- Updated backend alias imports to `@/backend/...`.
- Replaced the two-process launcher and rewrites with standard single-process Next.js scripts.
- Kept Axios on the same-origin `/api` base path.
- Kept JWT, HTTP-only cookie and database-backed authorization behavior in backend Route Handlers.
- Added a lightweight JWT signature check for page-level redirects; API Route Handlers remain responsible for database token-version and role validation.
- Merged frontend/backend package dependencies and merged the two existing npm lockfiles.

## Verification status

This package is a source/configuration consolidation. A clean `npm ci`, Next.js production build, test suite, and live MongoDB/OAuth/SMTP flows must be run in the target Windows/Linux environment before treating it as production verified. The previous environment could not complete registry downloads for native platform binaries, so no claim of a successful production build is made here.

## Run

```bash
npm ci
cp .env.example .env.local
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp`.
