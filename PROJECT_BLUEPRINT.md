# 🏗️ AuthTestExpo: Project Master Blueprint

This document serves as the complete technical guide for the AuthTestExpo project. It details the migration from Capacitor to Expo CNG, the authentication setup, and the critical "Offline Workaround" used to bypass local network restrictions.

---

## 1. Project Overview & Stack

The project was migrated from a Capacitor-based stack to **React Native Expo** using the **Continuous Native Generation (CNG)** workflow. This allows for a managed developer experience while maintaining a clean, standard iOS project in the `ios/` folder.

**Core Technology Stack:**
- **Framework:** React Native / Expo (SDK 55)
- **Authentication:** Firebase Auth + Google Sign-In SDK
- **UI Architecture:** Glassmorphism (`expo-blur`) + `react-native-safe-area-context`
- **Icons:** Custom SVGs via `react-native-svg` (Strict: No Unicode Emojis)
- **Styling:** Vanilla StyleSheet with Apple-inspired design patterns.

---

## 2. Sensitive Credentials & Identity

### 🆔 App Identity
- **App Name:** AuthTest
- **Bundle Identifier:** `com.officialvishwateja.authtest`

### 🔥 Firebase Web Configuration
Used in `authConfig.ts` for secondary authentication/persistence:
```typescript
{
  apiKey: "AIzaSyA3vUX0D-t_HJRtG2KzVdYS0iJ5dSy0R-g",
  authDomain: "officialvishwatejaweb.firebaseapp.com",
  projectId: "officialvishwatejaweb",
  appId: "1:80396166731:web:0b20b94f9261db1faa4fce"
}
```

### 🔑 Google Auth Configuration
- **iOS Client ID:** `80396166731-52098b4toe8ulk1spgfr9soa0e87n4k1.apps.googleusercontent.com`
- **iOS URL Scheme (app.json):** `com.googleusercontent.apps.80396166731-52098b4toe8ulk1spgfr9soa0e87n4k1`

---

## 3. Native Configuration (The Bridge)

The `app.json` file is the source of truth for generating the native iOS code. The `@react-native-google-signin/google-signin` plugin handles the automatic modification of the `Info.plist` and native dependencies.

### `app.json` Blueprint:
```json
{
  "expo": {
    "name": "AuthTest",
    "slug": "authtest-expo",
    "version": "1.0.0",
    "ios": {
      "bundleIdentifier": "com.officialvishwateja.authtest",
      "supportsTablet": true
    },
    "plugins": [
      [
        "@react-native-google-signin/google-signin",
        {
          "iosUrlScheme": "com.googleusercontent.apps.80396166731-52098b4toe8ulk1spgfr9soa0e87n4k1"
        }
      ]
    ]
  }
}
```

---

## 4. The "Offline Workaround" Protocol

Due to local network restrictions on the device, we implemented a production-style offline workaround to load the JavaScript bundle directly from the iPhone's storage.

### Step 1: Export the Bundle
Run this command from the project root every time you want to see code changes:
```bash
npx expo export:embed --platform ios --dev false --entry-file index.js --bundle-output ios/main.jsbundle --assets-dest ios
```

### Step 2: Xcode Manual Setup
1. Open the project in Xcode (`xed ios`).
2. Right-click the **AuthTest** folder in the Project Navigator.
3. Select **"Add Files to 'AuthTest'..."**.
4. Select `main.jsbundle` from the `ios/` folder.
5. **CRITICAL:** Ensure **"Copy items if needed"** is **UNCHECKED** (so it references the live file) and your target is selected.

### Step 3: AppDelegate Patch
Modified `ios/AuthTest/AppDelegate.swift` to force the app to ignore the network and load the local bundle:
```swift
class ReactNativeDelegate: ExpoReactNativeFactoryDelegate {
  override func sourceURL(for bridge: RCTBridge) -> URL? {
    bridge.bundleURL ?? bundleURL()
  }

  override func bundleURL() -> URL? {
    // This loads the bundle we generated in Step 1
    return Bundle.main.url(forResource: "main", withExtension: "jsbundle")
  }
}
```

---

## 5. UI & Design System

### 💎 Glassmorphism Specs
- **Background:** High-res abstract images with dark/vibrant gradients.
- **Card Blur:** `BlurView` with `intensity={80}` and `tint="light"`.
- **Borders:** `borderRadius: 30`, `borderWidth: 1`, `borderColor: 'rgba(255,255,255,0.4)'`.

### 🛡️ Iconography
Icons are implemented via `react-native-svg` to ensure they look crisp on high-PPI displays (iPhone 16).
Example (Google 'G'):
```tsx
<Svg width={24} height={24} viewBox="0 0 48 48">
  <Path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
</Svg>
```

---

## 6. Maintenance & Updates

### 🔄 Updating the App
1. Edit code in `App.tsx`.
2. Re-run the **Export Bundle** command (Section 4, Step 1).
3. Switch to Xcode and press **Cmd + R**.

### 🏗️ Creating Fresh Native Builds
If you add new libraries (e.g., `npm install expo-camera`), you must run:
```bash
npx expo prebuild
cd ios && pod install
```
*Note: After a prebuild, you may need to re-apply the AppDelegate patch for the offline workaround.*
