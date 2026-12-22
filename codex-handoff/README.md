# Codex Handoff Folder

Everything another AI (Codex, or any model) needs to continue work on
WeatherQ without first interviewing the user.

## Files in this folder

| File | Purpose |
|---|---|
| `PROMPT.md` | **Start here.** Rules, boundaries, and the expected reading order. |
| `PROJECT_CONTEXT.md` | Product identity, DDP branding, live Play Store status, key URLs. |
| `TECH_STACK.md` | Exact runtime versions — Expo 58, RN 0.88, Nav v7, Reanimated 4, etc. |
| `CODEBASE_MAP.md` | File-by-file guide: what lives where, what imports what. |
| `GIT_WORKFLOW.md` | Branching + commit rules. DDP attribution. |
| `TASK.md` | **The job for this session** — weather icon redesign brief. |
| `reference/CURRENT_WeatherIcon.js` | Snapshot of the current icon code. |
| `reference/COLORS.md` | Palette & gradients used across the app. |

## Also read (outside this folder)

- `../CHANGELOG.md` — complete v1.0.0 → v1.8.5 release history
- `../VERSION_CONTROL.md` — git strategy guide
- `../README.md` — top-level project README (if present)
- `../src/` — the actual code

## When done

- Deliver your work on `feature/<slug>` branch
- Merge to `develop`, then to `main`, then tag `vX.Y.Z` (see GIT_WORKFLOW.md)
- Update `CHANGELOG.md` with your changes
- Bump version in `app.json` and `src/screens/AboutScreen.js`
- Print a one-line summary of what shipped
