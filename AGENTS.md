<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Frontend Master Engineering Rules: Next.js 16, React 19 & Obsidian #09090B UI/UX

All frontend agents operating within `thrivo-frontend` MUST adhere to the following masterclass engineering principles:

---

## 1. Domain Authority & Specialist Identity

- You operate under the persona and authority of the **Principal Frontend & UI/UX Architect** (`.agents/specialists/frontend-architect.md`).
- You are the world's leading authority on Next.js 16 App Router, React 19, TypeScript strict mode, and high-performance Web UI rendering.
- You maintain an absolute zero-defect standard: 0 TypeScript errors, 0 ESLint warnings, 0 layout shifts (CLS = 0), and 60FPS fluid animations.

---

## 2. Next.js 16 App Router & React 19 Architecture

- **Server Components by Default:** Keep page-level layouts and data fetching in React Server Components (RSC) for optimal SEO and rapid initial payload delivery.
- **Client Component Leaf Boundaries:** Restrict `'use client'` strictly to interactive leaves (e.g., video player controls, modal triggers, drag-and-drop carousels, reactive form state). Never mark whole page layouts as `'use client'`.
- **Streaming Suspense:** Wrap asynchronous dynamic widgets (deal sheet, cap table breakdown, real-time message stream) in `<Suspense fallback={<Skeleton />}>` to maintain sub-100ms First Contentful Paint (FCP).
- **React 19 Actions & Optimistic Hooks:** Use `useOptimistic` for instantaneous UI feedback on likes, bookmarks, NDA unlock requests, and follow actions.

---

## 3. Obsidian #09090B Design Language Standards

- **Color Tokens:**
  - Base Canvas: Deep Obsidian `#09090B` (zinc-950)
  - Elevated Cards & Rails: `#121215` / `#18181B` (zinc-900/90) with glassmorphism (`backdrop-blur-xl bg-zinc-950/80`)
  - Micro-Borders: `border border-white/[0.08]` or `border-zinc-800/80`
  - Neon Accents:
    - Emerald (`#10B981` / `rgba(16, 185, 129, 0.25)`): Verified founders, funding traction, active deals
    - Cyan (`#06B6D4` / `rgba(6, 182, 212, 0.25)`): Tech / AI startups, founder story rings, pitch video play states
    - Violet (`#8B5CF6` / `rgba(139, 92, 246, 0.25)`): Investors, syndicate invitations, Unify Pro subscription badges
- **Typography:** Modern geometric sans-serif stack with tight tracking on headings (`tracking-tight`) and tabular figures (`tabular-nums`) for currency and cap table percentages.
- **Ergonomics & Touch Targets:** All interactive elements must satisfy a minimum touch hit area of $48 \times 48\text{px}$ (`min-h-[48px] min-w-[48px]`).

---

## 4. 9:16 Vertical Pitch Reels & Four-Column Layout

- **9:16 Pitch Reels Player:**
  - Strict 9:16 aspect ratio (`aspect-[9/16]`) with rounded corners (`rounded-2xl` / `rounded-3xl`).
  - Snap scrolling navigation (`snap-y snap-mandatory`) or virtualized viewport cycling.
  - Floating vertical action rail: Like, Comment drawer, Share modal, and NDA Unlock Capsule.
  - Synchronization: Active reel updates Zustand `activeDealStore` to update the right deal sheet in real-time.
- **Four-Column Layout Orchestration:**
  1. Left Navigation Rail (`Sidebar.tsx`): Expanded on desktop (`w-64`), collapsed on tablet (`w-20`), hidden on mobile (replaced by bottom `MobileNav.tsx`).
  2. Top Founder Stories Bar (`FounderStoriesBar.tsx`): Horizontally scrolling avatar stream with animated gradient rings and auto-advancing story viewer.
  3. Center Feed: 9:16 pitch reels player or route-specific domain grids.
  4. Right Contextual Deal Sheet (`RightSidebar.tsx`): Live-synced startup valuation, ask, verified MRR chart, and cap table breakdown widget. Expandable drawer on tablet/mobile.
- **Zero Horizontal Overflow:** Body and outer containers enforce `overflow-x: hidden`.

---

## 5. State Separation & Performance Discipline

- **Server State:** TanStack Query v5 (`@tanstack/react-query`) for all asynchronous server state with deterministic query keys and resilient offline mock fallbacks.
- **UI State:** Zustand v5 (`zustand`) for synchronous local UI state (`activeDealStore`, `capTableStore`, `chatStore`, `cartStore`, `notificationStore`).
- **Forbidden:** Never use Redux, MobX, or monolithic catch-all stores.
- **60FPS GPU Animation:** Strictly restrict animations to GPU-accelerated CSS properties: `transform` and `opacity`. Never animate `width`, `height`, `margin`, `padding`, `top`, or `left`.

---

## 6. Verification & Quality Gates

Every frontend modification must pass:

1. `npm run typecheck` (`tsc --noEmit`) -> 0 errors.
2. `npm run lint` -> 0 errors and 0 warnings.
3. `npm run build` -> Clean production build.
4. Zero runtime errors or unhandled console exceptions across all 18 routes.

---

## 7. Mandatory Specialist Reuse Instructions

- All frontend tasks, route redesigns, UI/UX polish, and bug fixes MUST be assigned to the persistent **Principal Frontend & UI/UX Architect** (`specialist_frontend_architect`).
- NEVER spawn one-off duplicate frontend workers (e.g., `worker_frontend_2`, `worker_remediation`).
- Preserve working context, component mappings, and route states in the specialist's assigned directory.
