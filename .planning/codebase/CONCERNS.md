---
last_mapped_commit: 26396e8f44d5a8c7142b8a34066c03e2d8f8e0db
last_mapped_at: 2026-10-18
---
# Technical Debt & Concerns

**Analysis Date:** 2026-10-18

## Technical Debt & Fragile Areas

1. **Uncommitted Working Tree Changes:**
   - The workspace contains experimental verification logs, temporary chrome profiles (`scripts/.temp-chrome-*`), and untracked screenshots in `scripts/screenshots/`.
   - Temporary artifacts should be cleaned or added to `.gitignore` to keep git status clean.
2. **Hardcoded Fallback Secret in Auth:**
   - `lib/auth.ts` retains a fallback string for `JWT_SECRET`: `"airbots_ninja_foundry_secret_key_2026_room_b321"`. In production cloud deployments, `JWT_SECRET` must strictly be enforced via environment variables.
3. **Database Concurrency & Production Scalability:**
   - SQLite is currently used via Prisma (`prisma/schema.prisma`). While fast and self-contained for development, multi-region or serverless deployments (Vercel/Cloud Run) will require PostgreSQL (Supabase, Neon, or Cloud SQL).

## Performance & Optimization Progress

- **Image Sequence Optimization (Resolved):** Previous 10 heavy 4MB PNG frames (40MB+) and experimental 73 frames have been streamlined into 20 high-quality WebP frames (~8MB total) with lossless PNG fallbacks.
- **Canvas Decoupling (Resolved):** Hero scrub canvas renders directly via RAF with sub-frame micro-blending, completely bypassing React virtual DOM re-renders and eliminating frame drops.
- **Scroll Ratio Calibration (Resolved):** Container height tuned to `220vh`, resolving previous sluggish scroll progression by establishing an exact 2-frame advancement per standard wheel notch.
