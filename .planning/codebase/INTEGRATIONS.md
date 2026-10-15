---
last_mapped_commit: 93d5afdbba9e537169142f2cf1d5fa3d8953130c
last_mapped_at: 2026-10-15
---
# External Integrations & Data Services

**Analysis Date:** 2026-10-15

## Database Layer

- **SQLite Database:** Local embedded storage managed via Prisma ORM (`prisma/schema.prisma`).
- **Connection Configuration:** Configured via `DATABASE_URL` environment variable.
- **Client Access:** Handled through custom helper in `lib/db.ts` with prepared queries and safety wrappers.

## Cloud Storage & File Synchronization

- **Google Drive Integration:** Managed in `lib/gdrive.ts` and triggered via `app/api/admin/gdrive-sync/route.ts`.
- **Purpose:** Synchronizes multimedia assets, intake records, project blueprints, or robot dossier data to/from designated Google Drive folders.

## Authentication & Authorization

- **Custom JWT Auth:** Implementation in `lib/auth.ts`.
- **Session Delivery:** HTTP-only authentication cookie (`airbots_shinobi_token`).
- **Endpoints:**
  - `app/api/auth/register/route.ts`: New operative registration with village/rank selection.
  - `app/api/auth/login/route.ts`: Verification and credential issuance.
  - `app/api/auth/logout/route.ts`: Cookie invalidation.
  - `app/api/auth/me/route.ts`: Current session claim extraction.

## External APIs & Webhooks

- Currently self-contained without mandatory third-party payment gateways or external SaaS identity providers.
- Admin APIs (`app/api/admin/operatives`) facilitate internal roster querying and rank promotion.
