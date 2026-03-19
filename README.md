# AuthTest-Premium

AuthTest-Premium is a high-end React Native Expo application designed for the iPhone 16. It features a stunning Apple-inspired UI with heavy glassmorphism and a seamless Google Sign-In authentication flow.

## 📱 Live Demo
- **iOS Development Build:** Physical iPhone 16 Pro (Mac M4 Environment)
- **Status:** Fully Functional (Offline Bundle Mode)

---

## 📋 Table of Contents
- [🏗️ Project Architecture](#🏗️-project-architecture)
- [💻 Technology Stack](#💻-technology-stack)
- [🧩 Features & Functionality](#🧩-features--functionality)
- [🔐 Authentication Flow](#🔐-authentication-flow)
- [⚙️ Installation & Setup](#⚙️-installation--setup)
- [🚀 Deployment (Offline Workaround)](#🚀-deployment-offline-workaround)

---

## 🏗️ Project Architecture

### Directory Structure
```text
AuthTestExpo/
├── App.tsx              # Main UI & Logic (Golden Sample)
├── authConfig.ts         # Firebase & Google SDK Init
├── index.js              # Registry Entry Point
├── app.json              # Expo CNG Configuration
├── PROJECT_BLUEPRINT.md  # Deep technical documentation
├── ios/                  # Native iOS Project (Managed via CNG)
│   ├── AuthTest/
│   │   ├── AppDelegate.swift  # Patched for Offline Load
│   │   └── main.jsbundle      # Embedded JS Brain
│   └── Podfile           # Native Dependency Management
└── assets/               # Static resources
```

---

## 💻 Technology Stack
- **Core:** React Native + Expo (Continuous Native Generation)
- **UI:** `expo-blur` (Glassmorphism), `react-native-safe-area-context`
- **Auth:** `@react-native-google-signin/google-signin` + Firebase Auth
- **Icons:** `react-native-svg` (Strictly No Unicode)
- **Persistence:** `@react-native-async-storage/async-storage`

---

## 🧩 Features & Functionality
- **Glassmorphism UI:** Premium frosted glass effects with dynamic backgrounds.
- **Personalized Header:** Fetches and displays user profile photo and full name from Google.
- **Session Persistence:** Automatically remembers the user across app restarts.
- **Native Experience:** Full production-grade iOS project integrated into the Expo workflow.

---

## 🔐 Authentication Flow
1. **Trigger:** User taps "Continue with Google".
2. **Native Sheet:** The official Apple/Google sign-in sheet is triggered natively.
3. **Identity Verification:** The `idToken` is retrieved and passed to Firebase.
4. **Session Start:** User profile details are saved to state and persisted via AsyncStorage.

---

## ⚙️ Installation & Setup

1. **Clone & Install:**
   ```bash
   git clone https://github.com/Code-Smith-07/AuthTest-Premium.git
   cd AuthTest-Premium/AuthTestExpo
   npm install
   ```

2. **Native Linking:**
   ```bash
   cd ios && pod install
   ```

---

## 🚀 Deployment (Offline Workaround)

To bypass local network restrictions and run directly on your iPhone 16:

1. **Export Bundle:**
   ```bash
   npx expo export:embed --platform ios --dev false --entry-file index.js --bundle-output ios/main.jsbundle --assets-dest ios
   ```
2. **Build in Xcode:**
   Open `ios/AuthTest.xcworkspace` and press **Cmd + R**.

---

## ⚖️ License

This project is dual-licensed under the **MIT License** and the **Apache License, Version 2.0**.

Copyright © 2026 **Official Vishwateja**. All rights reserved.
