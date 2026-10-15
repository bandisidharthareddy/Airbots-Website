---
last_mapped_commit: 93d5afdbba9e537169142f2cf1d5fa3d8953130c
last_mapped_at: 2026-10-15
---
# Technical Debt & Concerns

**Analysis Date:** 2026-10-15

## Technical Debt & Fragile Areas

1. **Uncommitted Staged / Working Tree Changes:**
   - Multiple core component files have been moved or removed into `components/archive/` while landing and intake pages were being restructured.
   - Working tree has numerous untracked files (`ASSETS/`, `archive/`, `components/unlumen-ui/`) that need clear staging or `.gitignore` management.
2. **Hardcoded Fallback Secret in Auth:**
   - `lib/auth.ts` contains a fallback string for `JWT_SECRET`: `"airbots_ninja_foundry_secret_key_2026_room_b321"`. In production deployments, `JWT_SECRET` must strictly be enforced from environment variables to prevent token spoofing.
3. **Database Scalability (SQLite):**
   - SQLite is currently used as the database provider in `prisma/schema.prisma`. While ideal for local development, production multi-instance deployments (e.g. Vercel / serverless containers) may face concurrency lock issues or ephemeral filesystem resets. A migration path to PostgreSQL (e.g. Supabase, Neon, or Cloud SQL) should be evaluated.
4. **Lack of Automated Test Suite:**
   - Absence of automated regression testing poses a risk during refactors of auth, user ranking logic, or 3D canvas viewport resize handling.

## Performance & Bundle Considerations

- Heavy 3D libraries (`three`, `@react-three/fiber`, `@react-three/drei`) combined with multiple animation libraries (`gsap`, `framer-motion`, `motion`) can inflate initial JavaScript client bundle size. Dynamic imports (`next/dynamic` with `ssr: false`) should be maintained for 3D viewports.
