---
phase: "3"
slug: "view-transitions-fast-chapter-routing"
status: draft
nyquist_compliant: true
wave_0_complete: false
created: "2026-10-22"
---

# Phase 3 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution of View Transitions & Fast Chapter Routing.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | TypeScript Compiler + Headless Chrome CDP Automation |
| **Config file** | `tsconfig.json` |
| **Quick run command** | `npx tsc --noEmit` |
| **Full suite command** | `node scripts/verify_view_transitions_and_routing.js && npx tsc --noEmit` |
| **Estimated runtime** | ~12 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx tsc --noEmit`
- **After every plan wave:** Run `node scripts/verify_view_transitions_and_routing.js`
- **Before `/gsd-verify-work`:** Full suite must be green + `npm run build` passing
- **Max feedback latency:** 15 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------------|-----------|-------------------|-------------|--------|
| 03-01-01 | 01 | 1 | FR-03.1 | `next-view-transitions` root integration | integration | `npx tsc --noEmit` | ✅ | ⬜ pending |
| 03-01-02 | 01 | 1 | FR-03.1 | Navigation touchpoint link upgrade | integration | `npx tsc --noEmit` | ✅ | ⬜ pending |
| 03-01-03 | 01 | 2 | FR-03.1 | CSS pseudo-elements & reduced motion | visual/e2e | `npx tsc --noEmit` | ✅ | ⬜ pending |
| 03-01-04 | 01 | 2 | FR-03.2 | `content-visibility: auto` containment | perf/layout | `node scripts/verify_view_transitions_and_routing.js` | ❌ W0 | ⬜ pending |
| 03-01-05 | 01 | 3 | FR-03.3 | Accessible route announcements & error bounds | a11y | `node scripts/verify_view_transitions_and_routing.js` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- Create `scripts/verify_view_transitions_and_routing.js` to assert CDP navigation, computed styles, and accessibility attributes.
