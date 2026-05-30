import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.traiviu.app',
  appName: 'Traiviu',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      backgroundColor: '#2c2c2c',
    },
  },
  server: {
    cleartext: true
  }
};

export default config;
