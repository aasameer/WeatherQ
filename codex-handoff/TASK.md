# 🎨 Task — Redesign Animated Weather Icons (v1.9.0)

## Goal

Replace the current `src/components/WeatherIcon.js` with a premium,
beautifully animated set of weather icons that feel alive, modern, and
emotional. The icons are one of the most visible parts of the app and
deserve the "wow" treatment.

## Current state

Open `reference/CURRENT_WeatherIcon.js` to see what's there today.
Summary of what currently ships (9 types):

| Type | Current animation |
|---|---|
| `sunny` | 12 rays slow rotation + body pulse |
| `night` | Crescent moon + 2 twinkling stars |
| `cloudy` | Horizontal drift |
| `partly_cloudy` (day) | Sun behind drifting cloud |
| `partly_cloudy` (night) | Moon behind darker cloud |
| `rainy` | 3 staggered falling raindrops |
| `snowy` | 3 staggered snowflakes |
| `stormy` | Flashing lightning bolt |
| `fog` | 3 lines fading in opposite cycles |

They work but look primitive — flat, limited palette, basic physics.

## Design direction — "weather moods, not icons"

Think **Apple Weather**, **Carrot Weather**, or **Peaceful** app levels
of polish. Each icon should:

- Have **depth** (layered shapes, subtle shadows/glows, gradients)
- Have **meaningful motion** (not just rotation — think light rays that
  sweep, raindrops with varied size+velocity+opacity, clouds that
  breathe, storms with multi-layered lightning, snow that drifts with
  slight horizontal sway)
- Feel **temperature-appropriate** (warm palette for sun, cold palette
  for snow, muted/dramatic palette for storm)
- Work across the app's existing dark-blue gradient backgrounds

## Must-have improvements

1. **Sun** — multi-layered rays (long slow sweep, short fast sweep),
   warm glow halo that breathes, sun body with radial gradient
2. **Moon** — proper crescent shadow, subtle crater details or gradient,
   nebula/stardust background (static or very slow-moving)
3. **Rain** — 5-8 raindrops of varied length + opacity, falling at
   slightly different speeds, with occasional splash at bottom of
   viewport
4. **Snow** — 6-8 snowflakes, each drifting with sine-wave horizontal
   sway, not straight-line vertical
5. **Storm** — double cloud (foreground + shadow cloud), lightning that
   flashes with proper bright core + glow fade, optional rain drops
   behind the bolt
6. **Fog** — layered horizontal strokes with parallax (back layer
   moves slow, front layer faster) for depth
7. **Partly cloudy** — sun/moon partially occluded by cloud, cloud
   drifts with slight Z-axis scale change
8. **Cloudy** — two-tone cloud with subtle inner highlight, gentle
   vertical bob + horizontal drift
9. **NEW optional** — "wind" icon for high wind conditions (if
   `wind_speed_10m > 50`); currently falls back to cloudy or sunny

## Non-negotiable constraints

- **Pure SVG + Animated/Reanimated** — NO Lottie JSON, NO Skia, NO native modules
- **Expo Go compatible** — must render fully in Expo Go SDK 58
- **Prop-compatible** with current usage: must accept `type`, `size`,
  `isDay` props. The ICON_MAP shape stays the same so existing callers
  in `WeatherCard` and `ShareCard` just work.
- **Performance** — 60fps minimum, no jank. Use `useNativeDriver: true`
  on all transforms. Prefer Reanimated 4 shared values for complex paths.
- **Size** — should look great at 50px (share card) and 110px (share
  story) without any scaling artifacts.

## Suggested implementation approach

1. Set up the new file as `src/components/WeatherIcon.js` (replace in place)
2. Extract reusable sub-components first:
   - `<SunBody size color glowStrength />`
   - `<MoonBody size />`
   - `<CloudShape size shade />`
   - `<Raindrop size opacity duration delay />`
   - `<Snowflake size opacity drift />`
   - `<LightningBolt flashing />`
3. Compose each type as a layered View stack with these sub-components
4. Use `useRef(new Animated.Value(...))` + `Animated.loop` for simple
   cycles, `useSharedValue` + `useAnimatedStyle` for complex physics
5. Test in `WeatherCard` (home, 88px) and both `ShareCardSquare` (60px)
   and `ShareCardStory` (110px) sizes

## Acceptance checklist

- [ ] All 9 icon types (10 if you add Wind) render
- [ ] Icons are visibly more detailed/polished than before
- [ ] Each icon has distinct, meaningful motion (no copy-paste)
- [ ] No rendering glitches at 50, 88, or 110px
- [ ] Props interface unchanged (type, size, isDay)
- [ ] Zero new native modules
- [ ] Runs in Expo Go SDK 58 without warnings
- [ ] Git workflow followed (feature branch → merge → tag v1.9.0)
- [ ] CHANGELOG + app.json + AboutScreen version bumped to 1.9.0
- [ ] DDP co-author line on all commits

## Bonus points

- Prefers-reduced-motion check (iOS settings) — slow down animations
- Interactive: tap the icon on home screen → brief celebratory animation
- Day/night color palette ramps smoothly (not hard-swap)
- Extract a small `WEATHER_ICON_PALETTE` constant so future redesigns
  tweak colors in one place

## When done

Run in Expo Go via tunnel and verify all 9 types by:
- Opening home (your location's current weather)
- Opening Share (template preview with both square and story)
- Mentally compare before/after by diffing against
  `reference/CURRENT_WeatherIcon.js`

Then merge, tag v1.9.0, push, and tell the user what shipped in one
line.
