# Git Workflow (STRICT)

## Branches

```
main       → production, every commit here corresponds to a vX.Y.Z tag
develop    → integration branch for merged features
feature/*  → one branch per feature, cut from develop
fix/*      → one branch per bugfix, cut from develop
chore/*    → cut from develop for non-feature work
```

## Starting any work

```bash
git checkout develop
git pull origin develop
git checkout -b feature/<short-slug>   # or fix/… or chore/…
```

## Commit attribution — MANDATORY

Every commit message must end with:

```
Co-Authored-By: Digital Development Pioneers <noreply@devpioneers.sa>
```

Example full commit:

```bash
git commit -m "$(cat <<'EOF'
feat(v1.9.0): animated weather icons v2 — depth, parallax, particles

What changed:
  · Redesigned 9 SVG weather icon components
  · Added Reanimated 4 shared values for rain velocity
  · Replaced rotation-only sun with pulsing halo + ray sweep
  · ...

Co-Authored-By: Digital Development Pioneers <noreply@devpioneers.sa>
EOF
)"
```

## Shipping a release

```bash
# 1. Merge your feature into develop
git checkout develop
git merge --no-ff feature/<slug> -m "Merge feature/<slug> into develop"

# 2. Bump version — THREE places
#    - app.json → "version": "X.Y.Z"
#    - src/screens/AboutScreen.js → heroVersion text
#    - CHANGELOG.md → add a new section at the top

# 3. Merge develop into main
git checkout main
git merge --no-ff develop -m "Release vX.Y.Z — <one-line summary>"

# 4. Tag
git tag -a vX.Y.Z -m "WeatherQ vX.Y.Z — <one-line summary>"

# 5. Delete the local feature branch (optional but tidy)
git branch -d feature/<slug>

# 6. Push everything
git push origin main develop --tags
```

## Semantic versioning

- **Major** — breaking changes to the API or data format (rare for a mobile app)
- **Minor** — new user-facing features
- **Patch** — bug fixes, visual polish, re-releases

For the weather-icon redesign task: **v1.9.0** (minor — visible new feature).

## If a push fails with "email privacy" error

The committer email must be a GitHub noreply address, not a real email.
Local project config is already set to the right one. Do NOT change it.

If somehow a commit slips through with a real email:

```bash
git config user.email "3432369+aasameer@users.noreply.github.com"
git rebase --exec 'git commit --amend --reset-author --no-edit' origin/main
git push origin main --force-with-lease
```

(Use `--force-with-lease` not `--force`.)

## Never do

- Force-push to `main` or `develop` without `--force-with-lease`
- Commit `.env`, `node_modules`, `ios/`, `android/`, `.expo/`
- Skip the CHANGELOG update when bumping version
- Skip the DDP co-author line
- Bump an unrelated package version "while you're in here"
