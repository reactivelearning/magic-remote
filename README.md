# Magic Remote

A React Native application for Magic Remote functionality, supporting both Android and iOS platforms.

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18 (recommended: >= 20.19.4)
- **npm** >= 8
- **React Native CLI** (installed globally or via npx)
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)
- **CocoaPods** (for iOS dependencies)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/magic-remote.git
   cd magic-remote
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   npm run pod:install
   ```

## 📱 Development

### Starting the Development Server

```bash
npm start
```

### Running on Android

1. **Start Android emulator or connect device**
2. **Run the app**
   ```bash
   npm run android
   ```

### Running on iOS (macOS only)

1. **Run the app**
   ```bash
   npm run ios
   ```
   
   **Alternative: Open in Xcode**
   ```bash
   xed -b ios
   ```

### Development Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Metro bundler |
| `npm run start:reset` | Start Metro with cache reset |
| `npm run android` | Run on Android |
| `npm run ios` | Run on iOS |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues |
| `npm test` | Run tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage |

## 🏗️ Building for Production

### Android Production Build

1. **Generate release bundle**
   ```bash
   npm run bundle:android
   ```

2. **Build APK**
   ```bash
   npm run build:android
   ```

3. **Build AAB (for Play Store)**
   ```bash
   cd android && ./gradlew bundleRelease && cd ..
   ```

### iOS Production Build

1. **Generate release bundle**
   ```bash
   npm run bundle:ios
   ```

2. **Build for Archive**
   ```bash
   npm run build:ios
   ```

3. **Open in Xcode for distribution**
   ```bash
   xed -b ios
   ```

## 🧹 Maintenance Scripts

| Command | Description |
|---------|-------------|
| `npm run clean` | Clean node_modules and reinstall |
| `npm run clean:android` | Clean Android build |
| `npm run clean:ios` | Clean iOS build |
| `npm run pod:install` | Install iOS CocoaPods |
| `npm run pod:update` | Update iOS CocoaPods |
| `npm run metro:reset` | Reset Metro cache |
| `npm run doctor` | Check React Native environment |
| `npm run info` | Display React Native info |

## 📁 Project Structure

```
magic-remote/
├── android/          # Android native code
├── ios/             # iOS native code
├── __tests__/       # Test files
├── App.tsx          # Main app component
├── index.js         # App entry point
├── package.json     # Dependencies and scripts
├── metro.config.js  # Metro bundler config
├── babel.config.js  # Babel configuration
├── tsconfig.json    # TypeScript configuration
└── README.md        # This file
```

## 🔧 Configuration Files

- **metro.config.js**: Metro bundler configuration
- **babel.config.js**: Babel transpiler settings
- **tsconfig.json**: TypeScript compiler options
- **.eslintrc.js**: ESLint rules
- **.prettierrc.js**: Prettier formatting rules
- **jest.config.js**: Jest testing configuration

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npm run metro:reset
   ```

2. **iOS build issues**
   ```bash
   npm run clean:ios
   npm run pod:install
   ```

3. **Android build issues**
   ```bash
   npm run clean:android
   ```

4. **Dependency issues**
   ```bash
   npm run clean
   ```

### Environment Check

Run the following to verify your setup:
```bash
npm run doctor
```

## 📦 Release Process

### Android Release

1. Update version in `android/app/build.gradle`
2. Generate signed APK/AAB
3. Test on multiple devices
4. Upload to Play Store

### iOS Release

1. Update version in Xcode project
2. Archive the app in Xcode
3. Test on multiple devices
4. Upload to App Store Connect

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Check the troubleshooting section above
- Review React Native documentation

---

**Note**: This project requires React Native 0.81.0 and is compatible with Node.js >= 18.
