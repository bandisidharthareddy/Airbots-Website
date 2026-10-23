---
last_mapped_commit: 26396e8f44d5a8c7142b8a34066c03e2d8f8e0db
last_mapped_at: 2026-10-18
---
# External Integrations & Data Services

**Analysis Date:** 2026-10-18

## Database Layer

- **SQLite Database:** Local embedded storage managed via Prisma ORM (`prisma/schema.prisma`).
- **Connection Configuration:** Configured via `DATABASE_URL` environment variable.
- **Client Access:** Handled through custom helper in `lib/db.ts` with prepared queries and safety wrappers.
- **Seed Pipeline:** `scripts/seed_portal_data.py` populates AICTE BoM records, tournament archives, documents, tasks, and role rosters.

## Image Processing & Computer Vision Pipeline

- **Python + OpenCV:** `scripts/generate_20_frames.py` uses `cv2.DISOpticalFlow` (Dense Inverse Search optical flow) to compute forward and backward displacement fields between keyframes, synthesizing 20 motion-interpolated frames with sub-pixel accuracy.
- **Dual Format Output:** Outputs both WebP (92% quality) and PNG (compression level 3) into `public/assets/robot-sequence/`.

## Cloud Storage & File Synchronization

- **Google Drive Integration:** Managed in `lib/gdrive.ts` and triggered via `app/api/admin/gdrive-sync/route.ts`.
- **Purpose:** Synchronizes multimedia assets, intake records, project blueprints, or robot dossier data to/from designated Google Drive folders.

## Authentication & Authorization

- **Custom JWT Auth:** Implementation in `lib/auth.ts`.
- **Session Delivery:** HTTP-only authentication cookie (`airbots_shinobi_token`).
- **Endpoints:**
  - `app/api/auth/register/route.ts`: New operative registration.
  - `app/api/auth/login/route.ts`: Verification and credential issuance.
  - `app/api/auth/logout/route.ts`: Cookie invalidation.
  - `app/api/auth/me/route.ts`: Current session claim extraction.

## Automated Verification Suite

- **Headless Chrome CDP:** Test harnesses in `scripts/` (`verify_smooth_scroll.js`, `verify_portal_and_site.js`, `verify_wordmark_exit.js`) connect to Chrome remote debugging port to assert DOM state, canvas dimensions, scroll progress, and visual rendering across scroll milestones.
