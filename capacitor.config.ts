import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.micontrol.app',
  appName: 'MiControl',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;

