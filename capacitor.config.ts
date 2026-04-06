import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.hound.app',
  appName: 'Hound',
  webDir: 'public',
  server: {
    androidScheme: 'https'
  }
};

export default config;
