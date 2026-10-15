---
last_mapped_commit: 93d5afdbba9e537169142f2cf1d5fa3d8953130c
last_mapped_at: 2026-10-15
---
# Directory Structure & Layout

**Analysis Date:** 2026-10-15

## Repository Structure Overview

```
.
├── .planning/                  # GSD planning specs, codebase maps, and roadmaps
│   └── codebase/               # 7-document codebase map
├── app/                        # Next.js App Router entry points and API routes
│   ├── api/                    # Server endpoints (auth, admin, cadre-intake)
│   ├── arena/                  # Arena battlebot and competition showcase
│   ├── arsenal/                # Robotics fleet, drone hardware, and CAD manifests
│   ├── cadre-intake/           # Member registration and recruitment intake
│   ├── legal/                  # Disclaimers and compliance documentation
│   ├── login/                  # Authentication interface
│   ├── profile/                # Operative profile dossier
│   ├── telemetry/              # Real-time sensors and telemetry data
│   ├── layout.tsx              # Root HTML/Body layout with providers
│   ├── page.tsx                # Main landing hero and portal
│   └── globals.css             # Base styles, brutalist utilities, and font imports
├── components/                 # React component library
│   ├── 3d/                     # Three.js / R3F Canvas and 3D scenes
│   ├── archive/                # Deprecated or reference UI components
│   ├── context/                # React context providers (HudContext)
│   ├── home/                   # Landing page specific components (Hero, Cadre, PortalHub)
│   ├── layout/                 # Shared header, footer, cursors, backgrounds
│   ├── ui/                     # Reusable micro-components (HankoSeal, CyberAudioWave)
│   └── unlumen-ui/             # Specialized card tilt and visual wrappers
├── data/                       # Static mock data, presets, and seed definitions
├── lib/                        # Shared utility libraries
│   ├── auth.ts                 # Bcrypt & JWT verification logic
│   ├── db.ts                   # Prisma client wrappers and safe user queries
│   ├── gdrive.ts               # Google Drive syncing logic
│   └── utils.ts                # Class merging (cn) and formatting helpers
├── prisma/                     # Database schema definitions
│   └── schema.prisma           # SQLite schema and User model
├── public/                     # Static media assets, fonts, videos, and icons
├── scripts/                    # Maintenance, role testing, and admin automation scripts
├── next.config.mjs             # Next.js bundler and image domain configuration
├── package.json                # Project dependencies and script declarations
├── tailwind.config.js          # Tailwind CSS theme configuration
└── tsconfig.json               # TypeScript compiler config
```

## Key Locations & Conventions

- **Routing:** Follows Next.js App Router convention (`page.tsx` for pages, `route.ts` for API handlers).
- **Component Naming:** PascalCase for React component files (e.g. `ShinobiProfileCard.tsx`).
- **Utility Naming:** camelCase for helper modules (e.g. `auth.ts`, `db.ts`).
- **Style Integration:** Tailwind utility classes enriched with custom CSS variable tokens defined in `app/globals.css`.
