---
last_mapped_commit: 93d5afdbba9e537169142f2cf1d5fa3d8953130c
last_mapped_at: 2026-10-15
---
# Technology Stack

**Analysis Date:** 2026-10-15

## Core Technologies

- **Runtime Environment:** Node.js (>=18.17.0)
- **Framework:** Next.js 14.2.35 (App Router)
- **Language:** TypeScript 5.6.3
- **Styling:** Tailwind CSS 3.4.14, PostCSS 8.4.47, Autoprefixer 10.4.20
- **3D Graphics & WebGL:** Three.js 0.160.0, @react-three/fiber 8.18.0, @react-three/drei 9.122.0
- **Animations:** Framer Motion 14.0.0, Motion 14.2.0, GSAP 3.12.5, @studio-freight/react-lenis 0.0.47
- **Database & ORM:** SQLite with Prisma ORM (schema located at `prisma/schema.prisma`)
- **Authentication & Security:** JSON Web Tokens (jsonwebtoken 9.0.2), bcryptjs 2.4.3
- **Icons & Theme:** Lucide React 0.453.0, next-themes 0.4.6

## Key Dependencies & Roles

- `next`: Full-stack React framework providing SSR/SSG and API route handlers (`app/api/`)
- `@react-three/fiber` & `@react-three/drei`: Declarative WebGL 3D canvas rendering for interactive robotics visualization
- `framer-motion` & `gsap`: Kinetic typography, cinematic scene transitions, and interactive UI motion
- `@studio-freight/react-lenis`: Smooth momentum scrolling
- `prisma`: SQLite client generator (`prisma-client-js`) for local structured data storage (User models, roles, rank attributes)
- `bcryptjs` + `jsonwebtoken`: User credential hashing and session authorization via HTTP-only cookie tokens

## Configuration

- `next.config.mjs`: Core Next.js configuration
- `tailwind.config.js`: Custom brutalist / cybernetic theme design tokens, font families, and palette definitions
- `tsconfig.json`: TypeScript compiler options and alias mappings (`@/*` mapping to root)
