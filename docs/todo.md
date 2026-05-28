# Task Plan

## Current Task: AI Agents Dashboard (React + TS + Vite + Tailwind)

### Phase 1 — Scaffold
- [x] Scaffold Vite + React + TS (manual, to avoid the interactive prompt)
- [x] Install Tailwind, React Router, lucide-react
- [x] Configure Tailwind (indigo `brand` palette, custom shadows, bounce-dot animation)
- [x] Set up folder structure (components, pages, context, data, types)
- [x] Replace boilerplate `App.tsx` and `index.css`

### Phase 2 — Foundation
- [x] Define types: `Agent`, `User`, `Message`, `Category`, `AvatarPreset`
- [x] Create `AuthContext` (fake login/logout, derive name from email)
- [x] Create `AgentsContext` (myAgents, teamAgents, CRUD, `importFromSource`, `hasFromSource`)
- [x] Seed data: 10 library agents, 4 team agents, 8 responses per category
- [x] React Router with protected routes (`ProtectedRoute` wrapper)

### Phase 3 — Pages
- [x] Login page
- [x] Main layout (`AppLayout` with NavBar tabs + "+ New Agent" + avatar dropdown)
- [x] My Agents (empty state + card grid + hover edit/delete)
- [x] Add/Edit Agent modal (name, description, API, webhook, category, 6 avatars, share toggle)
- [x] Delete confirmation dialog
- [x] Team Agents (3-dot menu with "Add to My Agents" / "Already added")
- [x] Agent Library (filter pills: All / Productivity / Code / Writing / Research / Finance)
- [x] Chat page (`/chat/:agentId`) with typing indicator + canned per-category responses

### Phase 4 — Verify
- [x] Vite dev server started, all routes open
- [x] Login → My Agents empty state → modal → card grid → Library → Team Agents → Chat all screenshotted
- [x] Mobile (375px) responsive verified
- [x] Production build passes (`vite build`)

## Review

**Result**: full AI Agents Dashboard scaffolded, implemented, and verified end-to-end. All 7 pages from the spec render correctly. Bundle size: 205 KB JS / 26 KB CSS (uncompressed).

**Key decisions**:
- Single React context (`AgentsContext`) owns both `myAgents` and `teamAgents`; sharing an agent inserts a mirror into `teamAgents` with `sourceId` pointing back, which makes the "Already added" check trivial.
- `OutletCtx` passes `openCreate` / `openEdit` from `AppLayout` down to child pages so the modal can be triggered from anywhere (navbar + empty state + card hover).
- Library cards and Team Agent cards share the same `AgentCard` component but pass different `footer` / `topRightSlot` content.
- `pickFakeResponse(category)` lives in `src/data/fakeResponses.ts` — 8 responses each across 5 categories.
- Chat is mounted as a fullscreen overlay (`fixed inset-0`) so it doesn't get squeezed by the layout's max-width container.

**Files touched**: 18 new source files across `src/components`, `src/pages`, `src/context`, `src/data`, `src/types`, plus root config (`package.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `.claude/launch.json`).
