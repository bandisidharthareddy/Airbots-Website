---
last_mapped_commit: 26396e8f44d5a8c7142b8a34066c03e2d8f8e0db
last_mapped_at: 2026-10-18
---
# Architecture & System Design

**Analysis Date:** 2026-10-18

## Pattern & Paradigm

- **Full-Stack Next.js App Router Architecture:** Combining server-rendered pages, API route handlers, and high-performance client-side WebGL / Canvas visualizers.
- **Cybernetic Brutalist UI System:** Distinctive design system blending industrial foundry brutalism, maximalist typography, and cybernetic aesthetic accents.
- **Continuous Background Architecture:** Persistent dark ambient background (`#080e10`), steel foundry grid, and atmospheric light cones extending seamlessly beneath hero, Cadre, and portal sections.

## Application Layers

1. **Presentation / Client Layer (`components/`):**
   - **Hero Scrub Canvas (`components/home/CinematicRobotHero.tsx`):** Hardware-accelerated 2D canvas scrubbing 20 optical-flow synthesized frames (`frame_001` - `frame_020` in WebP/PNG) with sub-frame micro-blending and 2-frame-per-scroll scrub ratio across a 220vh section.
   - **Atmospheric Shaders (`components/ui/cloud-shader.tsx`):** WebGL GLSL cloud curtain with bilateral parting effect, automatically pausing rendering when out of viewport.
   - **Feature Modules (`components/home/`):** `Cadre.tsx` (operative directorate hierarchy), `PortalHub.tsx` (9-tab technical operative suite), `ArtisticTicker.tsx`.
   - **3D Graphics (`components/3d/`):** WebGL viewports utilizing Three.js and `@react-three/fiber` for interactive robotics CAD inspection.
   - **Layout Wrappers (`components/layout/`):** Floating capsule navigation with morphing rail transitions, `Footer.tsx`, `CinematicTexture.tsx`, `GlobalCinematicBackground.tsx`.
   - **Interactive Contexts (`components/context/HudContext.tsx`):** HUD visibility toggle and sound synthesis states.
2. **Routing & Pages (`app/`):**
   - Public Landing: `app/page.tsx`
   - Chapter Portals: `app/arsenal/page.tsx`, `app/arena/page.tsx`, `app/telemetry/page.tsx`, `app/cadre-intake/page.tsx`, `app/portal/page.tsx`
   - Identity & Security: `app/login/page.tsx`, `app/profile/page.tsx`, `app/legal/page.tsx`
3. **API & Server Controller Layer (`app/api/`):**
   - Authentication endpoints: `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`.
   - Portal endpoints: `/api/portal/documents`, `/api/portal/tasks`, `/api/portal/competitions`, `/api/portal/suppliers`, `/api/portal/announcements`, `/api/portal/admin/*`.
   - Intake: `/api/cadre-intake`.
4. **Data Access & Domain Logic (`lib/`):**
   - `lib/db.ts`: Prisma client singleton wrapping SQLite database queries with safe serialization (`SafeUser`).
   - `lib/auth.ts`: Token signing, bcrypt credential verification, and cookie extraction helpers.
   - `lib/gdrive.ts`: External asset and storage pipeline.

## Data Flow

- User scrolls trigger direct DOM and Canvas updates via `requestAnimationFrame` decoupled from React Virtual DOM re-renders to maintain 60fps.
- API endpoints authenticate incoming requests via HTTP-only JWT cookies (`airbots_shinobi_token`) before querying SQLite via Prisma.
- Administrative operations log audits to the database and support real-time data inspection across portal hubs.
