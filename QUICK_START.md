# Magic Remote - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Prerequisites Check
```bash
# Check your environment
npm run doctor
```

### 2. Install Dependencies
```bash
# Install all dependencies
npm install

# For iOS (macOS only)
npm run pod:install
```

### 3. Start Development
```bash
# Start Metro bundler
npm start

# In a new terminal, run on your preferred platform:
npm run android  # For Android
npm run ios      # For iOS (macOS only)
```

## 📱 What You'll See

The Magic Remote app includes:
- **Power Control**: Turn devices on/off
- **Navigation**: Directional controls (Up, Down, Left, Right, Select)
- **Media Controls**: Play/Pause, Previous, Next
- **Volume Controls**: Volume Up, Down, and Mute
- **Dark/Light Mode**: Automatic theme switching

## 🛠️ Development Commands

| Command | Description |
|---------|-------------|
| `make help` | Show all available commands |
| `make dev` | Quick development setup |
| `make dev-android` | Run on Android |
| `make dev-ios` | Run on iOS |
| `make test` | Run tests |
| `make lint` | Check code quality |
| `make build-android` | Build Android release |
| `make build-ios` | Build iOS release |

## 🔧 Troubleshooting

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

### Environment Setup

For complete environment setup, run:
```bash
./scripts/setup.sh
```

## 📦 Production Build

### Android
```bash
# Build release APK
make build-android

# Build App Bundle (for Play Store)
cd android && ./gradlew bundleRelease && cd ..
```

### iOS
```bash
# Build release archive
make build-ios

# Open in Xcode for distribution
xed -b ios
```

## 🎯 Next Steps

1. **Customize the app**: Modify `App.tsx` to add your remote control functionality
2. **Add device discovery**: Implement Bluetooth/WiFi device scanning
3. **Add real remote protocols**: Implement IR, Bluetooth, or WiFi control
4. **Add user preferences**: Store device configurations
5. **Add analytics**: Track usage patterns

## 📚 Resources

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Project README](./README.md) - Complete documentation
- [Deployment Guide](./deployment.config.js) - Production deployment settings

---

**Happy coding! 🎉**
