# To-Do iOS (Capacitor + Capawesome Cloud)

A simple, clean iOS To-Do app built with **React + TypeScript + Vite** and **Capacitor 8** (Swift Package Manager), configured to build on **Capawesome Cloud** without needing a Mac.

## Features

- Daily progress hero card with live circular completion ring
- Horizontally scrollable color-coded task cards by category (`Personal Development`, `Home`, `Development`, `Wellness`)
- Tap a card's checkbox to complete/uncomplete with iOS haptic feedback, or tap the card to edit/delete
- Add new tasks via an iOS-style bottom sheet (`+ Add Task`)
- Live progress cards (today's ratio, weekly completion rate, remaining tasks)
- Persistent local storage and optional greeting personalization in Settings
- Native iOS safe-area & status bar support (`@capacitor/status-bar`, `@capacitor/haptics`)

## Local Development (Web Preview)

```bash
npm install
npm run dev
```

Open the local URL in your browser (tip: open DevTools Device Toolbar and pick an iPhone viewport to preview the mobile layout).

When you change web code and want to refresh the native iOS project locally:

```bash
npm run cap:sync
```

## Installing on iPhone with AltStore (Free — GitHub Actions)

This repo includes [`.github/workflows/ios-unsigned-ipa.yml`](.github/workflows/ios-unsigned-ipa.yml), which compiles an unsigned iOS device (`iphoneos`) `.ipa` on GitHub's macOS runners whenever you push to `main` (or trigger it manually under **Actions → Run workflow**).

1. Push your changes to `main` on GitHub.
2. Open the **Actions** tab on GitHub, click the **Build Unsigned iOS IPA (AltStore)** run, and wait for it to finish.
3. Download the **`To-Do-iOS-IPA`** artifact and unzip it to get **`To-Do.ipa`**.
4. Transfer `To-Do.ipa` to your iPhone (iCloud Drive, Files, etc.), open **AltStore → My Apps → `+`**, and select `To-Do.ipa` to sign & install it with your free Apple ID.

## Building for iOS on Capawesome Cloud

> **Bundle ID:** `com.artur.todoios` (configured in `capacitor.config.ts` and `ios/App/App.xcodeproj/project.pbxproj`). Change this to your own reverse-domain identifier before creating an App Store / TestFlight build.

### Option A: Connect a Git Repository (Recommended)

1. Push this repo to GitHub, GitLab, Bitbucket, or Azure DevOps (make sure the `ios/` folder and `package-lock.json` are committed).
2. In the **Capawesome Cloud Console**, create a new app and link your repository.
3. Go to **Native Builds → Build from Git**, pick platform **iOS**, and choose a build type:
   - **Simulator** — quickest way to test the cloud build pipeline without an Apple Developer account or signing certificates.
   - **Development / Ad Hoc / App Store** — requires uploading your Apple signing certificate and provisioning profile in Capawesome Cloud first.

### Option B: Trigger a Cloud Build Directly via Capawesome CLI

1. Log in to Capawesome Cloud:
   ```bash
   npx @capawesome/cli login
   ```
2. Create an app (or copy your existing App ID from the Capawesome Cloud Console):
   ```bash
   npx @capawesome/cli apps:create --name "To-Do"
   ```
3. Run a cloud iOS build straight from this directory:
   ```bash
   npx @capawesome/cli apps:builds:create --app-id <YOUR_APP_ID> --platform ios --type simulator --path .
   ```
   *(Capawesome Cloud automatically installs dependencies, runs `npm run build`, executes `npx cap sync ios`, and compiles the iOS Xcode project on its macOS Apple Silicon runners.)*
