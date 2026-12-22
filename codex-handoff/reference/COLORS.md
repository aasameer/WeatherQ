# WeatherQ Color Palette

Pull colors from `src/constants/colors.js` — do not hard-code.

## Weather Gradients (3-stop LinearGradient)

| Type | Stops |
|---|---|
| `sunny` | `#FF6B35 → #F7931E → #FFC300` (orange → amber → gold) |
| `partly_cloudy` | `#1A6FBF → #3B8FD4 → #72B5E8` (deep blue → sky) |
| `cloudy` | `#455A64 → #607D8B → #90A4AE` (slate → cool grey) |
| `rainy` | `#0D2137 → #1A3A5C → #2E6DA4` (midnight → steel blue) |
| `snowy` | `#2C7EA8 → #4CA8D5 → #AEE1F5` (icy blue → pale cyan) |
| `stormy` | `#0A0A1A → #1C1C3A → #2E2E5E` (near-black → deep violet) |
| `fog` | `#546E7A → #78909C → #B0BEC5` (fog-grey) |
| `night` | `#060818 → #0D1530 → #1A2A4A` (dark navy) |

## Accent (icon highlight color for each weather)

| Type | Accent |
|---|---|
| sunny | `#FFC300` |
| partly_cloudy | `#72B5E8` |
| cloudy | `#90A4AE` |
| rainy | `#4FC3F7` |
| snowy | `#E1F5FE` |
| stormy | `#7E57C2` |
| fog | `#CFD8DC` |
| night | `#5C6BC0` |

## Glass / UI overlays

```
GLASS.background  rgba(255,255,255,0.12)
GLASS.border      rgba(255,255,255,0.22)
GLASS.strong      rgba(255,255,255,0.18)
GLASS.dark        rgba(0,0,0,0.25)
```

## Text

```
TEXT.primary    #FFFFFF
TEXT.secondary  rgba(255,255,255,0.80)
TEXT.muted      rgba(255,255,255,0.55)
TEXT.accent     rgba(255,255,255,0.92)
```

## DDP brand colors (don't use for weather icons — use for branding only)

- Primary blue: `#3B8FD4`
- Logo neutral grey: `#CBD5E0` light / `#4A5568` dark

## Icon-specific suggestions

### Sun
- Body radial: `#FFF59D` center → `#FFC107` edge → `#FF9800` outer glow
- Rays: `#FFC107` (slow) + `#FFE082` (quick sweep) at different opacities

### Moon
- Body radial: `#F7FAFC` highlight → `#CBD5E0` shadow
- Star twinkle: pure white at 0.4 → 1.0 opacity oscillation

### Rain
- Drop color: `#63B3ED` with 0.7-0.9 alpha, lighter near top, darker at tail
- Splash (optional): `#63B3ED` with fading ring

### Snow
- Flake: pure white `#FFFFFF` at 0.9 alpha
- Shadow behind: `rgba(0,0,0,0.08)` for subtle depth

### Storm
- Cloud: `#4A5568` dark + `#2D3748` shadow layer
- Bolt core: `#FFEB3B` → outer glow `#F57F17` with blur
- Flash timing: 80ms on, 80ms off, 70ms on, 150ms fade — irregular

### Fog
- Lines: `#CBD5E0` back layer + `#E2E8F0` front layer
- Opacity: alternating 0.4-1.0 cycles

## Palette rules

- Prefer radial gradients for round shapes (sun/moon bodies)
- Prefer linear gradients for horizontal strokes (fog, rain tails)
- Use shadows sparingly — SVG `filter` is expensive; simulate with
  overlapping translated duplicates at lower opacity
