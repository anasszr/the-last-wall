# Last Wall: Samurai Defense — mobile apps

Capacitor project wrapping the web game for Android + iOS.
App name: **Last Wall: Samurai Defense** · App ID (placeholder, changeable only
before first store upload): `com.hanane.lastwall`

## What's here
- `www/index.html` — exported game; `www/assets/*.webp` — all 52 sprite assets
  (hero, bosses, dragon, healers, buildings). No missing sprites.
- `android/` — Android Studio/Gradle project (compile/target SDK 34)
- `ios/` — Xcode project (CocoaPods; run `pod install` on a Mac / Codemagic)
- `capacitor.config.ts` — app name/ID, splash, status bar
- `codemagic.yaml` — cloud build workflows for Android AAB + iOS TestFlight
- `resources/icon.png`, `resources/splash.png` — icon/splash masters
  (regenerate sizes: `npm run assets`)
- Plugins: Preferences (save), App, Haptics, SplashScreen, StatusBar,
  @capacitor-community/admob

## Ads (AdMob)
Currently Google **test** app IDs are in
`android/app/src/main/AndroidManifest.xml` and `ios/App/App/Info.plist`, and
test ad-unit placeholders are in `AD_CONFIG` inside `www/index.html`.
Before release, replace all of them with Hanane's real AdMob app IDs and
banner/interstitial/rewarded unit IDs. Never click your own live ads.

## Build locally (Android)
Needs JDK 17 + Android SDK (platform 34, build-tools 34).
```
npm install
npx cap sync android
cd android && ./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
# Release AAB (needs signing keystore): ./gradlew bundleRelease
```

## Build iOS
Cannot compile on Linux. Use Codemagic (`codemagic.yaml`, mac_mini_m2) or a Mac:
```
npm install && npx cap sync ios && cd ios/App && pod install
# open ios/App/App.xcworkspace in Xcode, sign with your team, Archive
```

## Hanane's exact next steps (accounts + submission)
1. **Google Play Console** — developer account (US$25 one-time):
   play.google.com/console. Create app "Last Wall: Samurai Defense",
   package `com.hanane.lastwall`. Upload signed AAB to Internal testing first.
   New personal accounts may need closed testing before production access.
2. **Apple Developer Program** — enrol (US$99/year): developer.apple.com.
   In App Store Connect create app, bundle ID `com.hanane.lastwall`,
   name "Last Wall: Samurai Defense" (reserves the name).
3. **AdMob** — admob.google.com: create Android + iOS apps and
   banner/interstitial/rewarded units; send Muse the IDs to paste in.
4. **Codemagic** — codemagic.io: connect git repo with this `mobile/` folder,
   add Android keystore + App Store Connect API key in Codemagic UI
   (secrets stay there), run `ios-release` (TestFlight) / `android-release`.
5. **Store listings** — screenshots, description, privacy policy URL.
   Game collects no personal data; AdMob collects ad identifiers — declare
   in Play Data Safety + Apple privacy labels; iOS ATT prompt if personalized ads.
6. Submit for review in both consoles.

Costs: ~US$124 total (Play $25 once + Apple $99/year).
