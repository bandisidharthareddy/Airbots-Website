---
last_mapped_commit: 26396e8f44d5a8c7142b8a34066c03e2d8f8e0db
last_mapped_at: 2026-10-18
---
# Technology Stack

**Analysis Date:** 2026-10-18

## Core Technologies

- **Runtime Environment:** Node.js (>=18.17.0), Python 3.14 (offline CV & data tooling)
- **Framework:** Next.js 14.2.35 (App Router)
- **Language:** TypeScript 5.6.3
- **Styling:** Tailwind CSS 3.4.14, PostCSS 8.4.47, Autoprefixer 10.4.20
- **3D Graphics & WebGL:** Three.js 0.160.0, @react-three/fiber 8.18.0, @react-three/drei 9.122.0, WebGL GLSL Shaders
- **Animations & Kinetics:** 2D Canvas scrubbing, Framer Motion 14.0.0, Motion 14.2.0, GSAP 3.12.5, @studio-freight/react-lenis 0.0.47
- **Database & ORM:** SQLite with Prisma ORM 5.x (`prisma/schema.prisma`)
- **Authentication & Security:** JSON Web Tokens (`jsonwebtoken` 9.0.2), `bcryptjs` 2.4.3
- **Computer Vision & Image Processing:** OpenCV 5.0 (`opencv-python`), Pillow 12.3.0, NumPy 2.5.3
- **Icons & Theme:** Lucide React 0.453.0, next-themes 0.4.6

## Key Dependencies & Roles

- `next`: Full-stack React framework providing SSR/SSG, App Router layouts, and API route handlers (`app/api/`)
- `components/home/CinematicRobotHero.tsx`: Decoupled 2D Canvas rendering engine with sub-frame micro-blending
- `cv2.DISOpticalFlow`: Python-driven Dense Inverse Search optical flow for synthesizing continuous robot movement frames
- `@studio-freight/react-lenis`: Smooth momentum scrolling with accessibility reduced-motion bypass
- `prisma`: Type-safe SQLite client for local development data storage
- `bcryptjs` + `jsonwebtoken`: Secure password hashing and HTTP-only session cookie management

## Configuration Files

- `next.config.mjs`: Next.js bundler settings, image domains, and headers
- `tailwind.config.js`: Custom brutalist theme tokens, Ronzino/Blackbird fonts, and industrial color palettes
- `tsconfig.json`: TypeScript compiler options and `@/*` alias mapping
