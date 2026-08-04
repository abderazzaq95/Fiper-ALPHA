# lib/supabase

Placeholder — Supabase client setup happens in Phase 2 (auth) once credentials are
available. Expected shape:

- `client.ts` — browser client (`createBrowserClient` from `@supabase/ssr`), using
  `getClientEnv()` from `lib/env/client.ts`.
- `server.ts` — server client for Server Components/Route Handlers
  (`createServerClient` from `@supabase/ssr`), reading/writing the auth cookie via
  `next/headers`.
- `middleware.ts` — session refresh helper for `middleware.ts` at the project root.

Nothing here yet — not wired up, no Supabase packages installed until Phase 2.
