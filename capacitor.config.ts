import type { CapacitorConfig } from '@capacitor/cli';

// Last Wall: Samurai Defense — no secrets in this file.
// appId is a placeholder Hanane can keep or change BEFORE first store upload
// (it cannot change after publishing).
const config: CapacitorConfig = {
  appId: 'com.Hanane.Lastwall',
  appName: 'Last Wall: Samurai Defense',
  webDir: 'www',
  backgroundColor: '#87bfe8',
  ios: { contentInset: 'never' },
  android: { allowMixedContent: false },
  plugins: {
    SplashScreen: { launchShowDuration: 800, backgroundColor: '#87bfe8', showSpinner: false },
    StatusBar: { style: 'DARK', backgroundColor: '#00000000', overlaysWebView: true },
    // AdMob: real app IDs go in AndroidManifest.xml (com.google.android.gms.ads.APPLICATION_ID)
    // and ios/App/App/Info.plist (GADApplicationIdentifier) — see README. Placeholder test IDs
    // are currently in those files; replace with Hanane's AdMob IDs before release.
    // Ad unit IDs live in AD_CONFIG inside www/index.html.
  },
};
export default config;
