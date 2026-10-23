---
last_mapped_commit: 26396e8f44d5a8c7142b8a34066c03e2d8f8e0db
last_mapped_at: 2026-10-18
---
# Directory Structure & Layout

**Analysis Date:** 2026-10-18

## Repository Structure Overview

```
.
├── .planning/                  # GSD planning specs, codebase maps, and roadmaps
│   ├── codebase/               # 7-document architecture and technical reference
│   └── onboarding/             # Onboarding summary and index
├── app/                        # Next.js App Router entry points and API routes
│   ├── api/                    # Server endpoints (auth, portal, cadre-intake, admin)
│   ├── arena/                  # Arena battlebot and competition showcase
│   ├── arsenal/                # Robotics fleet, drone hardware, and CAD manifests
│   ├── cadre-intake/           # Operative registration and intake interface
│   ├── legal/                  # Disclaimers and compliance documentation
│   ├── login/                  # Authentication interface
│   ├── portal/                 # Operative Portal Hub (Dashboard, Documents, BoM, Tasks)
│   ├── profile/                # Operative profile dossier
│   ├── telemetry/              # Real-time sensors and telemetry data
│   ├── layout.tsx              # Root HTML/Body layout with providers
│   ├── page.tsx                # Main landing hero and portal
│   └── globals.css             # Base styles, brutalist utilities, and font imports
├── components/                 # React component library
│   ├── 3d/                     # Three.js / R3F Canvas and 3D scenes
│   ├── context/                # React context providers (HudContext)
│   ├── home/                   # Landing page components (CinematicRobotHero, Cadre, PortalHub)
│   ├── layout/                 # Shared header, footer, cursors, backgrounds
│   └── ui/                     # Reusable micro-components (HankoSeal, CloudShader)
├── data/                       # Static mock data, presets, and seed definitions
├── lib/                        # Shared utility libraries
│   ├── auth.ts                 # Bcrypt & JWT verification logic
│   ├── db.ts                   # Prisma client wrappers and safe user queries
│   ├── gdrive.ts               # Google Drive syncing logic
│   └── utils.ts                # Class merging (cn) and formatting helpers
├── prisma/                     # Database schema definitions
│   └── schema.prisma           # SQLite schema and User/Portal models
├── public/                     # Static media assets, fonts, videos, and icons
│   └── assets/
│       └── robot-sequence/     # 20-frame optical-flow image sequence (WebP & PNG)
├── scripts/                    # Maintenance, frame generation, and Chrome CDP verification scripts
│   ├── generate_20_frames.py   # OpenCV DIS optical flow 20-frame synthesis script
│   └── verify_smooth_scroll.js # Headless Chrome CDP verification test harness
├── next.config.mjs             # Next.js bundler and image domain configuration
├── package.json                # Project dependencies and script declarations
├── tailwind.config.js          # Tailwind CSS theme configuration
└── tsconfig.json               # TypeScript compiler config
```

## Key Locations & Conventions

- **Hero Canvas Sequence:** Located at `public/assets/robot-sequence/` (`frame_001` through `frame_020` in WebP/PNG). Managed by `components/home/CinematicRobotHero.tsx`.
- **Portal Hub:** Located at `app/portal/page.tsx` and `components/home/PortalHub.tsx` with API handlers in `app/api/portal/`.
- **Routing:** Follows Next.js App Router conventions (`page.tsx` for pages, `route.ts` for API handlers).
- **Component Naming:** PascalCase for React component files (e.g. `CinematicRobotHero.tsx`).
- **Utility Naming:** camelCase for helper modules (e.g. `auth.ts`, `db.ts`).
- **Style Integration:** Tailwind utility classes enriched with custom CSS variable tokens defined in `app/globals.css`.
