import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.rainsoul258studios.metaltytans',
  appName: 'METAL TYTANS GAME',
  webDir: 'www',
  bundledWebRuntime: false,
  android: { allowMixedContent: false },
  server: { androidScheme: 'https' },
};

export default config;
