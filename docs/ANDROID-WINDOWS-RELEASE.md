# Windows, PWA and Android Release Guide

## Current packaging strategy

- Windows: install the hosted PWA from a supported Chromium browser (Edge or Chrome).
- Linux/macOS/ChromeOS: install the same PWA where the browser supports installation.
- Android: package the existing web game with Capacitor and generate a native Android project locally.
- The Android wrapper does not make the game serverless: local game mode works offline, while accounts and ZBD operations require a reachable backend.

## Requirements

- Node.js 20.11+ and npm 10+
- Android Studio (current stable)
- Android SDK Platform and Build Tools installed through Android Studio
- JDK version supported by the installed Android Gradle Plugin

## Build web assets

```bash
npm install
npm run build:web
```

The command copies the current game HTML, PWA manifest, service worker, offline fallback and icon into `www/`.

## Generate the Android project

Run once on a workstation with Android Studio installed:

```bash
npx cap add android
npm run cap:sync:android
npx cap open android
```

In Android Studio, run the app on an emulator/device. For a signed release, configure an upload keystore outside the repository and use Android Studio's Generate Signed Bundle/APK workflow. Never commit keystores or passwords.

## Windows installation

1. Deploy the static PWA over HTTPS (GitHub Pages is supported).
2. Open the deployed game in Microsoft Edge or Google Chrome.
3. Use the browser's Install app option.
4. Launch METAL TYTANS GAME from the Windows Start menu.

## Offline behaviour and limitations

The Service Worker caches the main game shell and static assets. The game can use its local save mode while offline. Account login, cloud saves and Bitcoin Lightning payouts are online-only and must show a clear unavailable state when disconnected.

## Release gate

Do not label an Android APK or Windows installer as production-ready until native build, device tests, accessibility, save migration, backup/restore, security and store-signing checks pass.
