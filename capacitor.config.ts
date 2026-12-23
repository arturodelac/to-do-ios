import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.artur.todoios',
  appName: 'To-Do',
  webDir: 'dist',
  ios: {
    contentInset: 'never',
    backgroundColor: '#FFFFFF'
  },
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: 'LIGHT',
      backgroundColor: '#FFFFFF'
    }
  }
};

export default config;
