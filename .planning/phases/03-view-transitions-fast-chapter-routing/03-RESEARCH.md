# Phase 3 Research // View Transitions & Fast Chapter Routing

**Document Status:** Complete  
**Date:** 2026-10-22  
**Target Milestone:** Frontend Modernization & Performance Elevation  
**Phase Context:** Next.js 14.2.35 App Router, React 18.3.1, Tailwind CSS 3.4.14, Lenis Smooth Scroll  

---

## 1. Executive Summary & Recommended Approach

### 1.1 The Challenge in Next.js 14 App Router
The browser native [Document View Transitions API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API) (`document.startViewTransition`) allows seamless, hardware-accelerated animations between page states. However, in Next.js 14 App Router:
1. `router.push()` and `<Link>` navigation trigger asynchronous Server-Component data fetching and React Concurrent Mode updates (`React.startTransition`).
2. If `document.startViewTransition` is called naively with `router.push(href)`, the browser takes the old snapshot, but the transition callback returns *before* React commits the new DOM to the document. This results in the view transition capturing the *same* old page as the "new" snapshot, producing jarring flicker or broken animations.
3. Browser back/forward buttons trigger `popstate` events outside standard React link clicks, requiring coordinated snapshot gating.
4. Fallback support is required for browsers that do not yet implement native Document View Transitions (e.g., Firefox or older Safari).

### 1.2 Evaluation of Solutions

| Criterion | Native Manual Interceptor | `next-view-transitions` (v0.3.5) | Verdict |
| :--- | :--- | :--- | :--- |
| **App Router Integration** | High complexity: requires custom `useSyncExternalStore` + `use()` promise suspension for `popstate`. | Purpose-built by Shu Ding (Vercel core engineer) specifically for Next.js App Router + React 18/19. | **`next-view-transitions`** |
| **Dependencies & Bundle Footprint** | 0 external deps, ~200 lines custom code. | **0 external dependencies**, 8.5 KB unminified (13 KB package total), zero runtime bloat. | **`next-view-transitions`** |
| **Browser Fallback** | Manual `if ('startViewTransition' in document)` check. | Built-in graceful degradation: executes standard Next.js navigation if unsupported. | **Tie** |
| **Route Change Coordination** | Must synchronize React `startTransition` with resolution promise. | Native promise suspension (`use(currentViewTransition[0])`) ensures DOM is screenshotted before new render. | **`next-view-transitions`** |
| **Maintenance & Bug Surface** | High maintenance overhead when Next.js router internals evolve. | Active community maintenance aligned with Next.js core release cycle. | **`next-view-transitions`** |

### 1.3 Recommended Implementation Approach
1. **Adopt `next-view-transitions` (v0.3.5)** as the core transition engine:
   - Wrap the root DOM tree in `app/layout.tsx` with `<ViewTransitions>`.
   - Update navigation touchpoints (`components/layout/Header.tsx`, `components/layout/Footer.tsx`, `components/home/Hero.tsx`, `components/home/PortalHub.tsx`, `components/home/Cadre.tsx`, `app/cadre-intake/page.tsx`) to import `{ Link }` from `next-view-transitions`.
   - Update imperative router calls in `app/login/page.tsx` and `app/portal/page.tsx` to `useTransitionRouter()`.
2. **Implement Industrial Foundry CSS Transitions in `app/globals.css`**:
   - Cybernetic cross-scale dissolve with subtle contrast punch and spatial translation (`foundry-wipe`).
   - Isolate `<Header />` with `view-transition-name: airbots-header` so the floating capsule / left rail remains anchored without jerking or re-rendering during page transitions.
   - Enforce immediate cuts under `@media (prefers-reduced-motion: reduce)` to satisfy WCAG 2.2 accessibility.
3. **Smooth Scroll (Lenis) Coordination**:
   - Lenis smooth scroll provider (`components/layout/SmoothScrollProvider.tsx`) must reset scroll position to `(0, 0)` immediately on route transitions so incoming views render cleanly from the top fold without inertia drag.

---

## 2. Existing Routing Structure & Navigation Touchpoints

### 2.1 Route Inventory

| Route Path | Chapter Name | Key Features / Content | Navigation State |
| :--- | :--- | :--- | :--- |
| `/` | **Home / Proving Ground** | `CinematicRobotHero` (20-frame canvas), `Cadre` (Directorate), `PortalHub` (3 spreads), `Footer` | Primary entry point |
| `/arsenal` | **Fleet Directory** | 4-DOF Arm, LFR-SPEC, Fixed-Wing UAV, Titan-60; Photo vs CAD toggle | Chapter route |
| `/arena` | **Tournaments Ledger** | 27 national hackathons & combat bot competitions, placement badges, filter tabs | Chapter route |
| `/telemetry` | **Telemetry & Firmware** | 400Hz ATmega328P discrete PID loop, math formulas, real-time code viewer | Chapter route |
| `/cadre-intake` | **Recruitment Portal** | Room B-321 recruit application form, domain selection, return link | Chapter route |
| `/portal` | **Operative Suite** | 14 technical tabs (overview, search, docs, tasks, CAD, BOM, procurement, admin) | Protected / operative route |
| `/login` | **Authentication Gateway** | JWT session login, credentials form, redirect to `/portal` | Auth gate |
| `/legal` | **Legal & Compliance** | Safety compliance, university hardware charter, liability terms | Auxiliary route |

### 2.2 Navigation Touchpoint Audit

1. **`components/layout/Header.tsx`** (Primary Nav):
   - Contains links: `HOME` (`/`), `ROBOTS` (`/arsenal`), `TELEMETRY` (`/telemetry`), `TOURNAMENTS` (`/arena`), `CADRE` (`/#cadre`), `INTAKE` (`/cadre-intake`), and `OPERATIVE PORTAL` (`/portal`).
   - Uses `next/link` across desktop floating capsule, pinned left rail, and mobile drawer.
   - **Action:** Replace `import Link from "next/link"` with `import { Link } from "next-view-transitions"`. Add `style={{ viewTransitionName: "airbots-header" }}` or CSS class to the header root container.

2. **`components/layout/Footer.tsx`**:
   - Contains navigation columns for Chapters (`/arsenal`, `/arena`, `/telemetry`), Intake (`/cadre-intake`), Security (`/login`, `/portal`), and Legal (`/legal`).
   - **Action:** Upgrade to `{ Link } from "next-view-transitions"`.

3. **`components/home/Hero.tsx` & `components/home/PortalHub.tsx`**:
   - Deep CTA links into chapter routes (`/arsenal`, `/telemetry`, `/arena`).
   - **Action:** Upgrade internal link anchors to `Link` from `next-view-transitions`.

4. **`components/home/Cadre.tsx`**:
   - CTA button: `APPLY FOR CADRE RECRUITMENT` linking to `/cadre-intake`.
   - **Action:** Upgrade to `Link` from `next-view-transitions`.

5. **`app/cadre-intake/page.tsx`**:
   - Return banner: `← RETURN TO HOME` (`/`).
   - **Action:** Upgrade to `Link` from `next-view-transitions`.

6. **`app/login/page.tsx` & `app/portal/page.tsx`**:
   - Imperative routing with `const router = useRouter()`.
   - `router.push("/portal")` upon successful login; `router.push("/login")` upon session termination.
   - **Action:** Upgrade to `const router = useTransitionRouter()` from `next-view-transitions`.

---

## 3. CSS View Transition Styling: Cybernetic Foundry Theme

### 3.1 Pseudo-Element Tree Architecture
When a View Transition executes, the browser establishes the following pseudo-element tree on `document.documentElement`:
```
::view-transition
└── ::view-transition-group(root)
    └── ::view-transition-image-pair(root)
        ├── ::view-transition-old(root)  [Snapshot of departing route]
        └── ::view-transition-new(root)  [Snapshot of arriving route]
```
When elements declare isolated `view-transition-name: airbots-header`:
```
::view-transition
├── ::view-transition-group(root)
└── ::view-transition-group(airbots-header)
    └── ::view-transition-image-pair(airbots-header)
        ├── ::view-transition-old(airbots-header)
        └── ::view-transition-new(airbots-header)
```

### 3.2 Keyframes & Motion Design
The visual language of AIRBOTS demands precision, high-energy impact, and technical rigor rather than generic soft fades:
- **Departing View (`::view-transition-old(root)`)**: Drops brightness slightly (`0.85`), scales down minimally (`0.985`), and drifts upward by `8px` before dissolving.
- **Arriving View (`::view-transition-new(root)`)**: Emerges with crisp contrast (`brightness 1.1 -> 1.0`), scales from `1.01` to `1.0`, and settles upward by `8px`.
- **Duration**: `220ms` to `260ms` with high-inertia industrial bezier `cubic-bezier(0.16, 1, 0.3, 1)` (snappy ease-out, zero floaty overshoot).

```css
/* =========================================================================
   AIRBOTS CYBERNETIC FOUNDRY VIEW TRANSITIONS
   ========================================================================= */

@keyframes foundry-view-exit {
  0% {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: brightness(1) contrast(1);
  }
  100% {
    opacity: 0;
    transform: translateY(-8px) scale(0.985);
    filter: brightness(0.8) contrast(1.1);
  }
}

@keyframes foundry-view-enter {
  0% {
    opacity: 0;
    transform: translateY(8px) scale(1.01);
    filter: brightness(1.15) contrast(1.05);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: brightness(1) contrast(1);
  }
}

/* Document-level root transition */
::view-transition-old(root) {
  animation: 220ms cubic-bezier(0.16, 1, 0.3, 1) both foundry-view-exit;
}

::view-transition-new(root) {
  animation: 260ms cubic-bezier(0.16, 1, 0.3, 1) both foundry-view-enter;
}

/* Header element isolation - maintains stationary capsule without re-render flicker */
.view-transition-header {
  view-transition-name: airbots-header;
}

::view-transition-group(airbots-header) {
  animation-duration: 0s;
  z-index: 1000;
}

/* Reduced-motion accessibility bypass */
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}
```

---

## 4. `content-visibility: auto` & Containment Sizing Strategies

### 4.1 Rendering Performance Mechanics
`content-visibility: auto` instructs the browser layout and rendering engine (Blink/WebKit/Gecko) to skip rendering and painting work for DOM nodes that are outside the current viewport.
- **Benefits**:
  - Drops initial First Contentful Paint (FCP) and Time-to-Interactive (TTI) costs by up to 60% on long pages.
  - Eliminates compositor and layout recalculations for complex SVG vectors, large tables, and multi-tier grids until the user scrolls within range.
- **Pitfall**:
  - If applied without `contain-intrinsic-size`, the browser assumes an unrendered element has a height of `0px`. When scrolled into view, it snaps to its true size, causing massive scrollbar twitching and breaking scroll restoration.
- **Remedy**:
  - Modern syntax: `contain-intrinsic-size: auto <estimated-height>`.
  - The `auto` keyword tells the browser to store the element's actual rendered size once it has entered the viewport once, preventing any subsequent layout shifts.

### 4.2 Application Zones in AIRBOTS

| Target Component / View | Description | Estimated Size | Class Strategy |
| :--- | :--- | :--- | :--- |
| `components/home/PortalHub.tsx` | Sections 2 & 3 (Telemetry Core, Championship Chronicle) | `auto 900px` | `.cv-auto-section` |
| `components/home/Cadre.tsx` | Operative roster grids and intake banner | `auto 1100px` | `.cv-auto-section` |
| `app/arena/page.tsx` | 27-row competition ledger record cards | `auto 180px` | `.cv-auto-card` |
| `app/arsenal/page.tsx` | Vehicle specification dossiers and CAD schematics | `auto 650px` | `.cv-auto-panel` |
| `app/portal/page.tsx` | Inactive/offscreen operative tab panels (docs, tasks, CAD, inventory) | `auto 800px` | `.cv-auto-panel` |

### 4.3 Tailwind CSS Utility Declarations
In `app/globals.css`:
```css
/* Content Visibility Optimization Utilities */
@layer utilities {
  .cv-auto-section {
    content-visibility: auto;
    contain-intrinsic-size: auto 900px;
  }
  .cv-auto-panel {
    content-visibility: auto;
    contain-intrinsic-size: auto 600px;
  }
  .cv-auto-card {
    content-visibility: auto;
    contain-intrinsic-size: auto 180px;
  }
}
```

---

## 5. Focus Management, Accessibility & Error Boundaries

### 5.1 Route Focus Management & Screen Reader Announcements
Next.js App Router navigations are client-side transitions that do not trigger full browser page loads. Without active management:
1. Keyboard focus can get lost or remain anchored to the clicked link in the header/footer.
2. Screen reader users do not receive confirmation that the chapter has changed.

**Solution Architecture: Accessible Route Announcer & Focus Target**
1. **Chapter Route Announcer Component (`components/routing/RouteAnnouncer.tsx`)**:
   - An invisible live region with `role="status"` and `aria-live="polite"`.
   - On `usePathname()` change, updates its text:
     - `"Navigated to Chapter: Fleet Directory - AIRBOTS"`
     - `"Navigated to Chapter: Tournaments Ledger - AIRBOTS"`
     - `"Navigated to Chapter: Telemetry & Discrete PID - AIRBOTS"`
2. **Main Content Skip Link & Focus Sink**:
   - Include a hidden-until-focused `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to chapter content</a>`.
   - Primary page containers must include `<main id="main-content" tabIndex={-1} className="outline-none">` so keyboard focus can be moved directly to the content upon navigation.

### 5.2 Error Boundaries Across Route Transitions
Currently, `app/` lacks `error.tsx` and `not-found.tsx`. If a network blip or runtime exception occurs during client-side chapter routing, Next.js displays an unstyled white error screen.

**Requirements for `app/error.tsx`**:
- "use client" component accepting `{ error, reset }`.
- Consistent Cybernetic Industrial aesthetic:
  - Background `#0b0d0e` with ambient grid lines.
  - Telemetry error code readouts: `EXCEPTION DETECTED // SECTOR ROUTE BUS`.
  - Display error digest / message in monospace font (`Space Mono`).
  - Action buttons:
    - `RE-INITIALIZE ROUTE` (calls `reset()`).
    - `RETURN TO FOUNDRY BASE` (links to `/`).

**Requirements for `app/not-found.tsx`**:
- Handled when navigating to non-existent chapters or missing documents.
- Cybernetic 404 display: `ERROR 404 // UNRECOGNIZED FOUNDRY SECTOR`.

---

## 6. Validation Architecture & Verification Plan

### 6.1 Automated Verification Script
Create `scripts/verify_view_transitions_and_routing.js` utilizing the established Headless Chrome Chrome DevTools Protocol (CDP) pattern:
1. Launch Headless Chrome against `http://localhost:3000`.
2. Inspect `window.document.startViewTransition` availability.
3. Test sequential navigation from `/` to `/arsenal`, `/arena`, `/telemetry`, `/cadre-intake`, and `/portal`.
4. Validate that `document.querySelector('meta[name="theme-color"]')` and `#route-announcer[aria-live="polite"]` announce the updated chapter title.
5. Inspect computed styles on `.cv-auto-section` to confirm `content-visibility: auto` and `contain-intrinsic-size` are active in the browser engine.
6. Verify `@media (prefers-reduced-motion: reduce)` disables transition animations.
7. Capture transition milestone screenshots in `scripts/screenshots/`.

### 6.2 Build & Type Integrity Gate
- TypeScript compilation: `npx tsc --noEmit` must pass with 0 errors.
- Production build: `npm run build` must succeed cleanly with all static and dynamic route segments generated.

---

## 7. Recommended Task Breakdown for Phase 3 Execution

1. **Task 3.1: Package Installation & Root Setup**
   - Install `next-view-transitions@0.3.5`.
   - Wrap `app/layout.tsx` with `<ViewTransitions>`.
   - Add `components/routing/RouteAnnouncer.tsx` to announce chapter navigation.
2. **Task 3.2: Navigation Touchpoint Refactor**
   - Refactor `components/layout/Header.tsx` to use `{ Link }` from `next-view-transitions` and assign `view-transition-name: airbots-header`.
   - Refactor `components/layout/Footer.tsx`, `components/home/Hero.tsx`, `components/home/PortalHub.tsx`, `components/home/Cadre.tsx`, and `app/cadre-intake/page.tsx` to use view transition links.
   - Refactor imperative router calls in `app/login/page.tsx` and `app/portal/page.tsx` to `useTransitionRouter`.
3. **Task 3.3: CSS View Transitions & Reduced Motion**
   - Add cybernetic foundry view transition keyframes and pseudo-elements in `app/globals.css`.
   - Add `@media (prefers-reduced-motion: reduce)` overrides.
   - Synchronize Lenis scroll position reset on route change.
4. **Task 3.4: `content-visibility: auto` Containment Optimization**
   - Define utility classes in `app/globals.css`.
   - Apply to offscreen sections in `PortalHub.tsx`, `Cadre.tsx`, `app/arena/page.tsx`, `app/arsenal/page.tsx`, and `app/portal/page.tsx`.
5. **Task 3.5: Error Boundaries & 404 Recovery**
   - Create `app/error.tsx` with industrial telemetry styling and retry mechanics.
   - Create `app/not-found.tsx` with sector-not-found telemetry display.
6. **Task 3.6: Automated CDP Verification & Production Build**
   - Author and execute `scripts/verify_view_transitions_and_routing.js`.
   - Validate with `npx tsc --noEmit` and `npm run build`.

---

## RESEARCH COMPLETE
