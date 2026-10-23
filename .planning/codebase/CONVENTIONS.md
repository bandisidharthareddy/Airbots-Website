---
last_mapped_commit: 26396e8f44d5a8c7142b8a34066c03e2d8f8e0db
last_mapped_at: 2026-10-18
---
# Code Style & Conventions

**Analysis Date:** 2026-10-18

## Language & Formatting

- **TypeScript:** Strict type checking enabled (`strict: true` in `tsconfig.json`). Zero compiler errors required (`npx tsc --noEmit`).
- **ES Modules:** Standard `import`/`export` syntax across client and server files.
- **Path Aliasing:** `@/*` configured to point directly to the project root for imports (e.g. `@/components/...`, `@/lib/...`).

## React & Next.js Patterns

- **Client vs Server Components:** Client components explicitly declare `"use client"` at the top when using React hooks (`useState`, `useEffect`, `useCallback`) or browser-only APIs (window, WebGL, Canvas, Lenis).
- **Decoupled Canvas Scrubbing:** Scrubbing loops use `useRef` for continuous coordinates and frame indices, updating the DOM and canvas directly via `requestAnimationFrame` to avoid triggering 60fps React virtual DOM re-renders.
- **Styling Standards:** Tailwind utility classes are combined using `cn()` utility (`clsx` + `tailwind-merge` pattern in `lib/utils.ts`).
- **Typography Tokens:** Strict font family usage (`font-heading` for Ronzino, `font-sans` for Inter, `font-mono` for Space Mono/IBM Plex Mono).

## Error Handling & Fallbacks

- **Image Formats:** WebP is preferred for high performance, with automated `.onerror` fallback switching to `.png`.
- **API Responses:** Uniform JSON error payloads with corresponding HTTP status codes:
  ```json
  { "error": "Descriptive message" }
  ```
- **Database Operations:** Wrapped in `try...catch` blocks with error logging before returning fallback safe structures or 500 status responses.

## Security Conventions

- **Secrets Management:** Credentials and secrets accessed via `process.env.*` with fallback defaults for local sandbox execution.
- **Password Storage:** Plain-text passwords must never be stored; hashed with `bcryptjs` using 10 salt rounds.
- **JWT Delivery:** Claims transported via secure, HTTP-only cookies (`airbots_shinobi_token`).
