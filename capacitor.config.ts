

import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.waeccbt.app',
  appName: 'Waec CBT',
  webDir: 'build',
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,  // Show splash screen for 3 seconds
      launchAutoHide: true,      // Automatically hide splash after duration
      backgroundColor: '#ffffff', // Background color of splash screen
      splashFullScreen: true,   // Use full screen for splash screen
      splashImmersive: true     // Immersive splash screen (hides the status bar)
    },
  },
  // Removed splash and icon configurations from android/ios
};

export default config;
