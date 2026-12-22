# 🤖 Codex — Handoff Prompt for WeatherQ

You are taking over active development of **WeatherQ**, a React Native weather +
quotes app built with Expo. Everything you need to continue is in this folder.

Read the files in this exact order before touching any code:

1. `README.md` — this folder's map
2. `PROJECT_CONTEXT.md` — product identity, branding, current state
3. `TECH_STACK.md` — versions of every runtime dep you need to respect
4. `CODEBASE_MAP.md` — where each feature lives and how the files talk
5. `GIT_WORKFLOW.md` — branching + commit rules you MUST follow
6. `TASK.md` — your focused job for this session
7. `reference/CURRENT_WeatherIcon.js` — the current icon implementation you're redesigning
8. `../CHANGELOG.md` — v1.0.0 through v1.8.5 release history

## Non-negotiable rules

- **Branding:** The product is operated by **Digital Development Pioneers (DDP)**,
  Riyadh, Saudi Arabia (devpioneers.sa). Every commit, footer, README, store
  listing, and copyright line must use this branding. Slogan:
  "Where creativity meets technology". Logo lives at `assets/ddp-logo.png`.

- **Expo Go compatibility:** Everything you add MUST run in Expo Go. Do NOT
  introduce native-only modules (no Lottie unless it's the SVG renderer,
  no Skia, no custom native code). Use only packages already in `package.json`,
  or add Expo-managed-workflow packages via `npx expo install <name>`.

- **Git workflow:** Always create a branch off `develop`, name it
  `feature/<slug>`, commit with proper DDP co-author, merge back with
  `--no-ff`, then merge develop into main and tag `vX.Y.Z`. Full details
  in `GIT_WORKFLOW.md`.

- **Commit attribution:** End every commit message with:
  `Co-Authored-By: Digital Development Pioneers <noreply@devpioneers.sa>`

- **Permission denied is a normal state** — any native API that needs
  OS permission (notifications, media library, location) must gracefully
  no-op when permission is denied. This was a hard-learned lesson; see
  `src/utils/notifications.js` for the pattern.

- **Version bumping:** When you ship a release, update ALL of:
  `app.json` → `version`, `src/screens/AboutScreen.js` → version label,
  `CHANGELOG.md` → new section at the top.

## The current task — see TASK.md

Your job is to **redesign the weather icons** so they look premium and
truly animated. The current icons in `src/components/WeatherIcon.js` work
but feel basic. Open `TASK.md` for the detailed brief, acceptance
criteria, and design direction.

## Boundaries

- Do not remove any existing feature without the user's explicit ask.
- Do not change core data flow (hooks, context, navigation) unless
  the task requires it.
- Do not upgrade package versions unless the task requires it — the
  stack was painfully aligned to work together. If you must bump,
  explain why in the commit message.
- Do not open PRs; the user merges locally through the git workflow.

## When you need the user

Ask one focused question when you genuinely need a decision they haven't
made (e.g., "animated SVG with Reanimated vs. inline Lottie JSON?").
Do not ask for permission to continue work the user already approved.

Good luck. Keep it tight, keep it on-brand, keep it shippable.
