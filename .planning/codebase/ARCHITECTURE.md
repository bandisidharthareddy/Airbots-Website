---
last_mapped_commit: 93d5afdbba9e537169142f2cf1d5fa3d8953130c
last_mapped_at: 2026-10-15
---
# Architecture & System Design

**Analysis Date:** 2026-10-15

## Pattern & Paradigm

- **Full-Stack Next.js App Router Architecture:** Combining server-side rendered layouts, server actions/route handlers, and rich client-side interactive WebGL/Three.js visualizers.
- **Cybernetic Brutalist UI System:** Distinctive design system blending industrial brutalism with cybernetic and shinobi aesthetics.

## Application Layers

1. **Presentation / Client Layer (`components/`):**
   - **3D Graphics:** Canvas instances in `components/3d/Scene.tsx` leveraging `@react-three/fiber` for real-time 3D models and viewport effects.
   - **Layout Wrappers:** `components/layout/Header.tsx`, `Footer.tsx`, `CinematicTexture.tsx`, `GlobalCinematicBackground.tsx`.
   - **Interactive Contexts:** `components/context/HudContext.tsx` controlling HUD visibility, dynamic audio waveform toggles, and tactical widgets across views.
   - **Feature Panels:** `components/home/Hero.tsx`, `Cadre.tsx`, `PortalHub.tsx`, `ArtisticTicker.tsx`.
2. **Routing & Pages (`app/`):**
   - Public Landing: `app/page.tsx`
   - Operative Hubs: `app/arsenal/page.tsx`, `app/arena/page.tsx`, `app/telemetry/page.tsx`, `app/cadre-intake/page.tsx`
   - Identity & Security: `app/login/page.tsx`, `app/profile/page.tsx`, `app/legal/page.tsx`
3. **API & Server Controller Layer (`app/api/`):**
   - RESTful endpoints handling operative authentication (`/api/auth/*`), member intake (`/api/cadre-intake`), and admin synchronization (`/api/admin/*`).
4. **Data Access & Domain Logic (`lib/`):**
   - `lib/db.ts`: Abstraction around Prisma ORM providing safe retrieval of user records, role checking, and sanitized query outputs (`SafeUser`).
   - `lib/auth.ts`: Token signing, password hashing (`bcryptjs`), and verification middleware helpers.
   - `lib/gdrive.ts`: External asset and storage pipeline.

## Data Flow

- Incoming requests to API routes validate payloads, check JWT cookies when authentication is required, and perform SQLite read/write operations via Prisma.
- UI state propagates through React hooks and React context (`HudContext`), coordinating ambient sound effects, background shaders, and interactive HUD overlays.
