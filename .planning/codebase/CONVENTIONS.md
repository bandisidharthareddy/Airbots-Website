---
last_mapped_commit: 93d5afdbba9e537169142f2cf1d5fa3d8953130c
last_mapped_at: 2026-10-15
---
# Code Style & Conventions

**Analysis Date:** 2026-10-15

## Language & Formatting

- **TypeScript:** Strict type checking enabled (`strict: true` in `tsconfig.json`).
- **ES Modules:** Standard `import`/`export` syntax across client and server files.
- **Path Aliasing:** `@/*` configured to point directly to the project root for imports (e.g. `@/components/...`, `@/lib/...`).

## React & Next.js Patterns

- **Client vs Server Components:** Client components explicitly declare `"use client"` at the very top of the file when using React hooks (`useState`, `useEffect`, `useContext`) or browser-only APIs (window, WebGL, Lenis).
- **Styling Standards:** Tailwind utility classes are combined using `cn()` utility (`clsx` + `tailwind-merge` pattern in `lib/utils.ts`).
- **State Management:** React Context (`HudContext`) used for cross-cutting HUD and audio states; local UI states managed via `useState`.

## Error Handling

- **API Responses:** Uniform JSON error payloads with corresponding HTTP status codes:
  ```json
  { "error": "Descriptive message" }
  ```
- **Database Operations:** Wrapped in `try...catch` blocks with error logging before returning fallback safe structures or 500 status responses.

## Security Conventions

- **Secrets Management:** Credentials and secrets accessed via `process.env.*` with fallback defaults for local sandbox execution.
- **Password Storage:** Plain-text passwords must never be stored; hashed with `bcryptjs` using 10 salt rounds.
- **JWT Delivery:** Claims transported via secure, HTTP-only cookies (`airbots_shinobi_token`).
