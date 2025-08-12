/**
 * Magic Remote - Deployment Configuration
 * This file contains deployment settings and build configurations
 */

module.exports = {
  // App Information
  app: {
    name: 'Magic Remote',
    version: '0.0.1',
    buildNumber: '1',
    bundleId: {
      android: 'com.magicremote.app',
      ios: 'com.magicremote.app'
    }
  },

  // Build Configurations
  build: {
    android: {
      debug: {
        bundleId: 'com.magicremote.app.debug',
        versionName: '0.0.1-debug',
        versionCode: 1,
        signingConfig: 'debug'
      },
      release: {
        bundleId: 'com.magicremote.app',
        versionName: '0.0.1',
        versionCode: 1,
        signingConfig: 'release',
        minifyEnabled: true,
        shrinkResources: true
      }
    },
    ios: {
      debug: {
        bundleId: 'com.magicremote.app.debug',
        version: '0.0.1-debug',
        buildNumber: '1',
        configuration: 'Debug'
      },
      release: {
        bundleId: 'com.magicremote.app',
        version: '0.0.1',
        buildNumber: '1',
        configuration: 'Release',
        distributionMethod: 'app-store'
      }
    }
  },

  // Environment Configurations
  environments: {
    development: {
      apiUrl: 'https://dev-api.magicremote.com',
      websocketUrl: 'wss://dev-ws.magicremote.com',
      logLevel: 'debug',
      enableAnalytics: false,
      enableCrashReporting: false
    },
    staging: {
      apiUrl: 'https://staging-api.magicremote.com',
      websocketUrl: 'wss://staging-ws.magicremote.com',
      logLevel: 'info',
      enableAnalytics: true,
      enableCrashReporting: true
    },
    production: {
      apiUrl: 'https://api.magicremote.com',
      websocketUrl: 'wss://ws.magicremote.com',
      logLevel: 'error',
      enableAnalytics: true,
      enableCrashReporting: true
    }
  },

  // Deployment Targets
  deployment: {
    android: {
      playStore: {
        track: 'internal', // internal, alpha, beta, production
        releaseNotes: {
          'en-US': 'Initial release of Magic Remote app'
        }
      },
      firebase: {
        projectId: 'magic-remote-app',
        appId: '1:123456789:android:abcdef123456'
      }
    },
    ios: {
      appStore: {
        teamId: 'YOUR_TEAM_ID',
        provisioningProfile: 'MagicRemote_AppStore',
        distributionMethod: 'app-store'
      },
      testFlight: {
        teamId: 'YOUR_TEAM_ID',
        provisioningProfile: 'MagicRemote_TestFlight',
        distributionMethod: 'ad-hoc'
      }
    }
  },

  // Code Signing
  signing: {
    android: {
      debug: {
        keystore: 'debug.keystore',
        password: 'android',
        alias: 'androiddebugkey',
        aliasPassword: 'android'
      },
      release: {
        keystore: 'release.keystore',
        password: process.env.ANDROID_KEYSTORE_PASSWORD,
        alias: process.env.ANDROID_KEY_ALIAS,
        aliasPassword: process.env.ANDROID_KEY_PASSWORD
      }
    },
    ios: {
      development: {
        teamId: process.env.IOS_TEAM_ID,
        provisioningProfile: 'MagicRemote_Development'
      },
      distribution: {
        teamId: process.env.IOS_TEAM_ID,
        provisioningProfile: 'MagicRemote_Distribution'
      }
    }
  },

  // Build Scripts
  scripts: {
    prebuild: [
      'npm run lint',
      'npm test'
    ],
    postbuild: [
      'npm run bundle:android',
      'npm run bundle:ios'
    ],
    deploy: [
      'npm run build:android',
      'npm run build:ios'
    ]
  },

  // Feature Flags
  features: {
    remoteControl: true,
    deviceDiscovery: true,
    voiceControl: false,
    gestureControl: false,
    cloudSync: false,
    analytics: true,
    crashReporting: true
  },

  // Performance Settings
  performance: {
    enableHermes: true,
    enableFlipper: false,
    enableNewArchitecture: false,
    bundleAnalyzer: false
  },

  // Security Settings
  security: {
    enableCertificatePinning: false,
    enableCodeObfuscation: true,
    enableRootDetection: true,
    enableEmulatorDetection: true
  }
};
