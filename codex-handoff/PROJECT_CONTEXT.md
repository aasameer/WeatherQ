# WeatherQ — Project Context

## Product

**WeatherQ** — a React Native app that pairs today's weather with a daily
inspirational quote. The hook is beautiful shareable weather + quote
cards for Instagram, WhatsApp, TikTok.

- **Tagline:** "Weather that speaks to you"
- **Package ID (Android):** `com.weatherq.app`
- **Bundle ID (iOS):** `com.weatherq.app`

## Branding — Digital Development Pioneers (DDP) · ALWAYS

| Field | Value |
|---|---|
| Legal name | Digital Development Pioneers |
| Short name | DDP |
| Slogan | Where creativity meets technology |
| Location | Riyadh, Saudi Arabia |
| Website | https://devpioneers.sa |
| Contact | sam.helmi90@gmail.com |
| Logo URL (live) | https://devpioneers.sa/src/logo.png |
| Logo path (local) | assets/ddp-logo.png |

### Copyright footer pattern
```
© 2026 Digital Development Pioneers. All rights reserved.
```

### Commit co-author line (REQUIRED on every commit)
```
Co-Authored-By: Digital Development Pioneers <noreply@devpioneers.sa>
```

## Live Status

| Channel | Current |
|---|---|
| GitHub repo | https://github.com/aasameer/WeatherQ |
| GitHub Pages | https://aasameer.github.io/WeatherQ |
| Privacy policy | https://aasameer.github.io/WeatherQ/privacy-policy.html |
| app-ads.txt | https://aasameer.github.io/app-ads.txt |
| Play Store | Live (v1.7.2 last published; local is v1.8.5) |
| App Store | Not yet submitted (no Apple Developer account connected) |
| EAS project | medsam90 account · project `weatherq` |
| AdMob | Configured: real App IDs + interstitial unit IDs in `.env` |

## Latest release (local)

- **v1.8.5** on `main`
- Rate limits tuned, banner ad added, SDK 58 upgrade + RN v7 + notification
  permission fix (see `CHANGELOG.md` for the full arc)

## Monetisation

- **AdMob interstitial** — fires after share/save on the Share screen,
  rate-limited (every 2nd action, max once per 30 min, 15s cold-start grace)
- **AdMob banner** — anchored adaptive, at the bottom of Share screen
- Uses Google test IDs in `__DEV__`, real unit IDs from `.env` in production
- All ads code lives in `src/ads/` — stay inside this directory for anything ad-related
