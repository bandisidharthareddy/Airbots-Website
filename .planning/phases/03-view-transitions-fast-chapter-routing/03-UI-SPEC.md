---
phase: "3"
slug: "view-transitions-fast-chapter-routing"
status: draft
shadcn_initialized: true
preset: none
created: "2026-10-22"
---

# Phase 3 — UI Design Contract

> Visual and interaction contract for Phase 3: View Transitions & Fast Chapter Routing.

---

## Design System

| Property | Value |
|----------|-------|
| Tool | Tailwind CSS + Custom Brutalist Theme |
| Preset | Cybernetic Industrial Foundry |
| Component library | `@base-ui/react` 1.9.0 + Custom UI Components |
| Icon library | `lucide-react` 0.453.0 |
| Font | Ronzino (Headings), Projekt Blackbird (Accents), Space Mono (Data/Code), Inter (Body) |

---

## View Transition Architecture

| Property | Value | Notes |
|----------|-------|-------|
| Root Provider | `<ViewTransitions>` | Wrapped in `app/layout.tsx` |
| Link Component | `import { Link } from 'next-view-transitions'` | Upgraded from `next/link` |
| Router Hook | `useTransitionRouter` | Replaces `useRouter` from `next/navigation` |
| Transition Name: Header | `airbots-header` | Attached to `<Header />` to keep nav fixed during transition |
| Transition Name: Content | `root` / default | Cross-morphing page chapter views |

---

## Motion & Keyframe Contracts

```css
::view-transition-old(root) {
  animation: 240ms cubic-bezier(0.16, 1, 0.3, 1) both foundry-view-exit;
}

::view-transition-new(root) {
  animation: 260ms cubic-bezier(0.16, 1, 0.3, 1) both foundry-view-enter;
}

@keyframes foundry-view-exit {
  from {
    opacity: 1;
    transform: scale(1);
    filter: brightness(1);
  }
  to {
    opacity: 0;
    transform: scale(0.985) translateY(-8px);
    filter: brightness(1.08);
  }
}

@keyframes foundry-view-enter {
  from {
    opacity: 0;
    transform: scale(1.012) translateY(8px);
    filter: brightness(0.94);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
    filter: brightness(1);
  }
}

/* Reduced Motion Exemption */
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}
```

---

## Content-Visibility Optimization Scale

| Class | Containment | Estimated Size | Targets |
|-------|-------------|----------------|---------|
| `.cv-auto-section` | `content-visibility: auto` | `contain-intrinsic-size: auto 900px` | `PortalHub.tsx` sections, `Cadre.tsx` roster |
| `.cv-auto-panel` | `content-visibility: auto` | `contain-intrinsic-size: auto 600px` | `app/portal/page.tsx` tabs, `app/arsenal/page.tsx` |
| `.cv-auto-card` | `content-visibility: auto` | `contain-intrinsic-size: auto 180px` | `app/arena/page.tsx` 27 match ledger cards |

---

## Accessibility & Announcer Specification

- Component: `components/routing/RouteAnnouncer.tsx`
- Element: `<div id="route-announcer" role="status" aria-live="polite" className="sr-only">`
- Behavior: Updates innerText with `Chapter: {title} // AIRBOTS Foundry` on route transition complete.
- Focus Target: Automatically shifts keyboard focus to top-level `<main id="main-content" tabIndex={-1}>`.

---

## Error & 404 Telemetry Interface

- `app/error.tsx`: Room B-321 telemetry diagnostics interface (`SYSTEM ANOMALY // CODE SEC-ERR`), containing an interactive retry button (`RE-INITIALIZE CHAPTER LINK`) and return home button.
- `app/not-found.tsx`: Sector not found colophon (`SECTOR OUT OF BOUNDS // 404`), styled with dark titanium background (`#0b0d0e`), coral accents (`#e05638`), and return link to foundry root.
