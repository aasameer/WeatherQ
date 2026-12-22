# Codebase Map

```
WeatherQ/
├── App.js                           # Entry — wraps providers, boots AdService + BG task
├── app.json                         # Expo config (icons, plugins, AdMob IDs, version)
├── babel.config.js                  # Reanimated 4 worklets plugin
├── eas.json                         # EAS Build profiles (dev/preview/production)
├── .env                             # AdMob production unit IDs
├── .env.example                     # Template (safe to commit)
├── CHANGELOG.md                     # v1.0.0 → v1.8.5
├── VERSION_CONTROL.md               # Branching reference
│
├── assets/                          # icons/splash/ddp-logo bundled with app
├── docs/                            # GitHub Pages: privacy, landing
├── store-assets/                    # Play Store feature graphics, screenshots
│
└── src/
    ├── ads/
    │   ├── AdService.js             # AdMob singleton + Expo Go safety + rate limiting
    │   └── BannerAdBar.js           # Expo Go-safe banner wrapper (null in Expo Go)
    │
    ├── api/
    │   ├── weatherService.js        # Open-Meteo + Nominatim reverse geocode
    │   └── quotesService.js         # ZenQuotes (EN) + curated fallback (AR/ES/FR)
    │
    ├── components/
    │   ├── WeatherBackground.js     # Dynamic gradient based on weather type
    │   ├── WeatherCard.js           # Main weather hero on home
    │   ├── WeatherIcon.js           # ⭐ YOUR TARGET — 9 animated SVG icons
    │   ├── QuoteDisplay.js          # RTL-safe quote renderer
    │   ├── ShareCard.js             # Square + Story share card templates
    │   ├── LoadingScreen.js         # Full-screen loader
    │   ├── ErrorView.js             # Full-screen error
    │   └── CitySwitcher.js          # Bottom-sheet modal for saved cities
    │
    ├── constants/
    │   ├── colors.js                # WEATHER_GRADIENTS, GLASS, TEXT
    │   ├── config.js                # DEFAULT_SETTINGS, CACHE_KEYS, API URLs
    │   ├── quotes.js                # 100+ curated quotes per language
    │   └── cardTemplates.js         # 4 share-card visual templates
    │
    ├── context/
    │   └── SettingsContext.js       # Global settings — useSettings() hook
    │
    ├── hooks/
    │   ├── useLocation.js           # GPS + reverse geocode
    │   ├── useWeather.js            # Fetch + cache weather
    │   ├── useQuote.js              # Daily random quote with lang-aware cache
    │   └── useSavedCities.js        # Multi-city manager
    │
    ├── navigation/
    │   └── AppNavigator.js          # React Navigation v7 stack
    │
    ├── screens/
    │   ├── SplashScreen.js          # Animated splash
    │   ├── HomeScreen.js            # Weather + quote + reschedule effect
    │   ├── SearchScreen.js          # City geocode search
    │   ├── ShareScreen.js           # Templates + format + ad hooks + banner
    │   ├── SettingsScreen.js        # All toggles, hour pickers, nav to About
    │   └── AboutScreen.js           # DDP branding + version + data sources
    │
    └── utils/
        ├── cache.js                 # AsyncStorage helpers
        ├── dateHelpers.js           # Date/time formatting
        ├── weatherHelpers.js        # WMO code → {emoji,label,type}
        ├── notifications.js         # Permission-gated scheduling (DO NOT BYPASS GATE)
        ├── backgroundTasks.js       # Daily refresh task (Expo Go safe)
        ├── smartRecommendations.js  # 40+ rule engine for Smart Tips
        ├── rateApp.js               # In-app review (expo-store-review + fallback)
        └── referral.js              # "Invite friends" share flow
```

## Key data flow

```
HomeScreen
  ├── useSavedCities  → activeCity
  ├── useLocation(isCurrentLocation)  → coords (only if active city is "current")
  ├── useWeather      → fetchWeather(lat, lon) → weather + cityInfo
  ├── useQuote        → loadQuote(language) → quote
  └── useEffect:
      rescheduleAllNotifications({ weather, quote, settings })
      — INTERNALLY permission-gated, never throws
```

## Important code-safety patterns

1. **Permission gate** — any OS-permission call sits behind
   `getNotificationPermission()` or `MediaLibrary.requestPermissionsAsync(true)`
2. **Expo Go detection** — `Constants.executionEnvironment === 'storeClient'`
3. **AdMob isolation** — never import `react-native-google-mobile-ads` outside
   `src/ads/` files; use `getUnitId()` and `getBannerPrimitives()` exports instead
4. **Try/catch on native scheduling** — all `scheduleNotificationAsync` calls
   go through `safeSchedule()` helper in `notifications.js`
