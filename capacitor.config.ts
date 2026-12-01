import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.juniorastronaut.missiontrainer',
  appName: 'Junior Astronaut Mission Trainer',
  webDir: 'dist',
  android: { allowMixedContent: false },
};

export default config;
