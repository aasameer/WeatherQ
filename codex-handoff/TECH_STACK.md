# Tech Stack — Locked Versions

Every version below was hand-aligned. **Do not bump unless the task
requires it.** A random `expo install --fix` after a careless install
will propose incompatible versions.

## Runtime

| Package | Version | Why it matters |
|---|---|---|
| **Expo SDK** | `^58.1.4` | Current Expo Go only accepts SDK 58 |
| **React Native** | `0.88.2` | Removed `InteractionManager` — forced RN Nav v7 |
| **React** | `19.3.0` | Paired with RN 0.88 |
| **React Navigation** | `@native ^7.5.5` + `@stack ^7.13.0` | v6 crashed on RN 0.88 |
| **Reanimated** | `4.7.1` | Uses the `react-native-worklets/plugin` babel transform |
| **react-native-worklets** | `0.13.3` | **Required** by Reanimated 4 babel plugin |
| **react-native-svg** | `15.16.0` | Used extensively by `src/components/WeatherIcon.js` |
| **react-native-view-shot** | `6.1.1` | Captures the share card as PNG |
| **react-native-gesture-handler** | `~3.3.0` | Required by React Navigation stack |
| **react-native-screens** | `~4.31.0` | Required by React Navigation stack |
| **react-native-safe-area-context** | `~5.11.1` | Required by React Navigation stack |

## Expo modules

| Package | Version | Use |
|---|---|---|
| `expo-constants` | `~58.0.16` | Expo Go detection via `executionEnvironment` |
| `expo-linear-gradient` | `~58.0.4` | Share card backgrounds + UI |
| `expo-location` | `~58.0.24` | GPS for weather |
| `expo-media-library` | `~58.0.15` | Save share cards (write-only perm) |
| `expo-notifications` | `~58.1.12` | Daily reminders + wake-up + smart tips |
| `expo-sharing` | `~58.0.24` | Native share sheet |
| `expo-splash-screen` | `~58.0.15` | Keeps splash up during async init |
| `expo-status-bar` | `~58.0.6` | Status bar styling |
| `expo-store-review` | `~58.0.3` | Smart rate prompt |
| `expo-task-manager` | `~58.0.16` | Register the BG refresh task |
| `expo-background-fetch` | `~58.0.15` | 12h background refresh of weather |
| `expo-dev-client` | `~58.0.23` | For dev builds with native modules |

## 3rd-party

| Package | Version | Notes |
|---|---|---|
| `@react-native-async-storage/async-storage` | `2.2.0` | All settings + cache persistence |
| `@react-native-community/datetimepicker` | `9.2.1` | Alarm time picker |
| `react-native-google-mobile-ads` | `^16.3.3` | AdMob SDK. Only load when NOT in Expo Go. |
| `lottie-react-native` | `~7.5.0` | Installed but **not currently used** anywhere |
| `@expo/vector-icons` | `^15.0.2` | Ionicons used widely |

## Babel

`babel.config.js` currently:
```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['react-native-worklets/plugin'],  // Reanimated 4 moved its plugin here
  };
};
```

## Expo Go safety rules

- `Constants.executionEnvironment === 'storeClient'` → running in Expo Go
- AdMob (`react-native-google-mobile-ads`) must NOT be required in Expo Go
- Notifications APIs that need OS permission must be guarded by
  `getNotificationPermission()` from `src/utils/notifications.js`
- `TaskManager.defineTask` is wrapped in try/catch inside
  `src/utils/backgroundTasks.js` so Expo Go doesn't crash
