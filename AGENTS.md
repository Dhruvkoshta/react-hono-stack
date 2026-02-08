# Agent Guide (bhvr-stack)

This repo is a Bun + Hono + Vite + React monorepo with shared types.
Use this guide when making changes in this workspace.

## Architecture
- **Client-Side Rendered (CSR)** - Pure SPA, no SSR
- **Authentication** - Better Auth with username + email/password + social OAuth
- **Notifications** - Sonner toast library for user feedback
- **Caching** - Client-side (TanStack Query) + Server-side (in-memory session cache)

## Workspace Layout
- `client/`: React app (Vite, TanStack Router, TanStack Query, Sonner)
- `server/`: Hono API (Bun runtime)
- `shared/`: shared types + Zod schemas
- Root: Turbo config, Biome config, common scripts

## Commands (Build / Lint / Test)

### Install
- `bun install`

### Dev
- `bun dev` (all workspaces)
- `bun dev:client` (client only)
- `bun dev:server` (server only)

### Build
- `bun build` (all workspaces)
- `bun build:client`
- `bun build:server`

### Lint + Format
- `bun lint` (Biome lint)
- `bun format` (Biome format, write)
- `bun type-check` (tsc via Turbo)

### Database (Drizzle)
- `bun db:push` (push schema to Postgres)
- `bun db:studio` (open Drizzle Studio)

### Tests
- `bun test` (runs Turbo test task)
- **Single test (when tests exist):**
  - `bun test --filter "<pattern>"`
  - or `bun test <path/to/test>`

## Code Style (Observed Conventions)

### Formatting
- Use Biome: tabs for indentation, double quotes.
- Avoid trailing whitespace.
- Organize imports (Biome assist).

### Imports
- Prefer absolute imports where available (client `@/`, shared `@shared/`).
- Order imports: React → TanStack → third-party → shared → local → relative.
- Keep type-only imports using `import type`.

### Naming
- Files: `kebab-case` for routes and utilities; `PascalCase` for components.
- Variables/functions: `camelCase`.
- Types/interfaces: `PascalCase`.
- Constants: `UPPER_SNAKE_CASE`.
- DB columns: `snake_case` in schema, `camelCase` in TS.

### Type Safety
- Prefer Zod for request validation and shared schemas.
- Infer types from Zod: `type X = z.infer<typeof schema>`.
- Keep shared types in `shared/src`.

### Error Handling
- Server: throw `HTTPException` for expected failures.
- Client: show user-facing errors with `sonner` toasts; avoid silent failures.
- Always return early after showing error toasts to prevent unintended redirects.

### API + Data
- Hono routes are grouped under `/api`.
- Auth routes are under `/api/auth/*` (Better Auth).
- For protected routes, check `c.get("user")` or use `requireAuth` middleware.
- Public endpoints (like `/hello`) can be defined outside `/api` prefix.

## Performance & Caching

### Client-Side (TanStack Query)
- **Stale Time**: 5 minutes - prevents unnecessary refetches
- **GC Time**: 10 minutes - keeps unused data in cache
- **Retry Logic**: Retry failed requests once
- **Refetch Strategy**: On window focus, not on mount if data is fresh
- **React Query Devtools**: Available in development mode

### Server-Side
- **Session Caching**: In-memory cache with 2-minute TTL
- **Session Cleanup**: Automatic cleanup every 5 minutes
- **HTTP Caching**: `Cache-Control` headers on auth endpoints (5 minutes)
- **Connection Pooling**: Postgres with max 10 connections, 20s idle timeout
- **Database Indexes**: Optimized for user lookups, session validation, account queries

### Best Practices
- Use `useCallback` for stable function references to prevent re-renders
- Add loading states to mutations to prevent duplicate requests
- Handle success/error states properly with toast notifications
- Manually redirect after auth operations using `useNavigate()` hook

## Project Patterns

### Hono
- Use `app.on(["GET", "POST"], "/api/auth/*", ...)` for Better Auth handler.
- Set `c.set("user")` and `c.set("session")` in a global middleware.
- Use `@hono/zod-validator` for params, query, and body validation.
- Request logging enabled in development via `logger()` middleware.

### Better Auth
- Auth config lives in `server/src/lib/auth.ts`.
- Drizzle adapter in `server/src/db`.
- Use `username` plugin to enable username sign-in.
- Schema must map table names: `user`, `session`, `account`, `verification`.

### TanStack Router
- File-based routes under `client/src/routes`.
- Use `_auth.tsx` as protected layout, redirect to `/login` if no session.
- `__root.tsx` renders global layout and devtools.
- Route preloading enabled with `defaultPreload: "intent"` (hover to prefetch).

### TanStack Query
- Keep query keys stable and array-based.
- Use `queryOptions` helpers for reuse.
- For auth state, prefer `authClient.useSession()`.
- Configuration in `client/src/main.tsx` with optimal stale/gc times.

## Environment Variables
- `DATABASE_URL` (Postgres)
- `BETTER_AUTH_SECRET` (min 32 chars)
- `BETTER_AUTH_URL` (server base URL)
- `CLIENT_URL` (client base URL for trusted origins)
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`
- `VITE_SERVER_URL` (client to server base URL)

## Repo Rules
- No Cursor rules found.
- No Copilot instructions found.

## Notes for Agents
- Do not commit unless the user requests.
- Avoid changing unrelated files.
- Keep auth pages minimal and consistent with existing styling.
- If a schema change is needed, update `server/src/db/schema` and run `bun db:push`.
- Bun runtime does not support Hono's `compress()` middleware - avoid using it.
