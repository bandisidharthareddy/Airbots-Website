---
last_mapped_commit: 26396e8f44d5a8c7142b8a34066c03e2d8f8e0db
last_mapped_at: 2026-10-18
---
# Testing Strategy & Practices

**Analysis Date:** 2026-10-18

## Current State

- **Automated Verification Harnesses (Headless Chrome CDP):**
  - `scripts/verify_smooth_scroll.js`: Automates headless Chrome to inspect hero geometry, verify scroll checkpoints (0%, 15%, 35%, 55%, 75%, 95%), validate active frame progression, and capture visual screenshots.
  - `scripts/verify_portal_and_site.js`: Verifies cross-portal routing, tab rendering, and data integrity.
  - `scripts/verify_wordmark_exit.js`: Validates the first-scroll exit behavior of the "AIRBOTS" wordmark in the top 4% of scroll.
  - `scripts/test-all-roles.js`: Asserts user authentication behaviors, role authorizations, and token verification against the SQLite database.
- **Static Type & Lint Verification:**
  - TypeScript compiler (`npx tsc --noEmit`): Strict zero-error policy.
  - Next.js linting (`npm run lint`).
  - Next.js production build (`npm run build`).

## Recommended Next Steps for Testing

1. Configure **Vitest** with `@testing-library/react` for unit testing utility modules (`lib/auth.ts`, `lib/db.ts`) and math/interpolation helpers.
2. Introduce **Playwright** for end-to-end continuous integration testing of registration, login flows, and canvas interaction across browsers.
