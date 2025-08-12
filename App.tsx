/**
 * Magic Remote - React Native App
 * A production-ready React Native application
 *
 * @format
 */

import React from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

// App configuration
const APP_CONFIG = {
  name: 'Magic Remote',
  version: '0.0.1',
  buildNumber: '1',
};

// Main App Component
function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? '#000000' : '#ffffff'}
      />
      <AppContent />
    </SafeAreaProvider>
  );
}

// App Content Component
function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const isDarkMode = useColorScheme() === 'dark';

  const handleRemoteAction = (action: string) => {
    Alert.alert('Magic Remote', `${action} action triggered!`);
    // TODO: Implement actual remote functionality
    console.log(`Remote action: ${action}`);
  };

  const styles = getStyles(isDarkMode, safeAreaInsets);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{APP_CONFIG.name}</Text>
        <Text style={styles.subtitle}>v{APP_CONFIG.version}</Text>
      </View>

      <View style={styles.remoteContainer}>
        {/* Power Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Power</Text>
          <TouchableOpacity
            style={styles.powerButton}
            onPress={() => handleRemoteAction('Power')}
            activeOpacity={0.7}
          >
            <Text style={styles.powerButtonText}>⏻</Text>
          </TouchableOpacity>
        </View>

        {/* Navigation Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Navigation</Text>
          <View style={styles.navigationContainer}>
            <TouchableOpacity
              style={styles.navButton}
              onPress={() => handleRemoteAction('Up')}
              activeOpacity={0.7}
            >
              <Text style={styles.navButtonText}>▲</Text>
            </TouchableOpacity>
            
            <View style={styles.navRow}>
              <TouchableOpacity
                style={styles.navButton}
                onPress={() => handleRemoteAction('Left')}
                activeOpacity={0.7}
              >
                <Text style={styles.navButtonText}>◀</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.navButton}
                onPress={() => handleRemoteAction('Select')}
                activeOpacity={0.7}
              >
                <Text style={styles.navButtonText}>OK</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.navButton}
                onPress={() => handleRemoteAction('Right')}
                activeOpacity={0.7}
              >
                <Text style={styles.navButtonText}>▶</Text>
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity
              style={styles.navButton}
              onPress={() => handleRemoteAction('Down')}
              activeOpacity={0.7}
            >
              <Text style={styles.navButtonText}>▼</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Media Controls */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Media</Text>
          <View style={styles.mediaContainer}>
            <TouchableOpacity
              style={styles.mediaButton}
              onPress={() => handleRemoteAction('Previous')}
              activeOpacity={0.7}
            >
              <Text style={styles.mediaButtonText}>⏮</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.mediaButton}
              onPress={() => handleRemoteAction('Play/Pause')}
              activeOpacity={0.7}
            >
              <Text style={styles.mediaButtonText}>⏯</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.mediaButton}
              onPress={() => handleRemoteAction('Next')}
              activeOpacity={0.7}
            >
              <Text style={styles.mediaButtonText}>⏭</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Volume Controls */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Volume</Text>
          <View style={styles.volumeContainer}>
            <TouchableOpacity
              style={styles.volumeButton}
              onPress={() => handleRemoteAction('Volume Down')}
              activeOpacity={0.7}
            >
              <Text style={styles.volumeButtonText}>-</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.volumeButton}
              onPress={() => handleRemoteAction('Mute')}
              activeOpacity={0.7}
            >
              <Text style={styles.volumeButtonText}>🔇</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.volumeButton}
              onPress={() => handleRemoteAction('Volume Up')}
              activeOpacity={0.7}
            >
              <Text style={styles.volumeButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Magic Remote - Ready to control your devices
        </Text>
      </View>
    </SafeAreaView>
  );
}

// Styles
const getStyles = (isDarkMode: boolean, safeAreaInsets: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDarkMode ? '#121212' : '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    paddingTop: safeAreaInsets.top + 20,
    paddingBottom: 20,
    backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: isDarkMode ? '#333333' : '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: isDarkMode ? '#ffffff' : '#000000',
  },
  subtitle: {
    fontSize: 14,
    color: isDarkMode ? '#888888' : '#666666',
    marginTop: 4,
  },
  remoteContainer: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: isDarkMode ? '#ffffff' : '#000000',
    marginBottom: 15,
    textAlign: 'center',
  },
  powerButton: {
    alignSelf: 'center',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: isDarkMode ? '#ff4444' : '#ff0000',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  powerButtonText: {
    fontSize: 32,
    color: '#ffffff',
  },
  navigationContainer: {
    alignItems: 'center',
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  navButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: isDarkMode ? '#333333' : '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  navButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: isDarkMode ? '#ffffff' : '#000000',
  },
  mediaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  mediaButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: isDarkMode ? '#2d2d2d' : '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  mediaButtonText: {
    fontSize: 24,
    color: isDarkMode ? '#ffffff' : '#000000',
  },
  volumeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  volumeButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: isDarkMode ? '#2d2d2d' : '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  volumeButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: isDarkMode ? '#ffffff' : '#000000',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
    borderTopWidth: 1,
    borderTopColor: isDarkMode ? '#333333' : '#e0e0e0',
  },
  footerText: {
    fontSize: 12,
    color: isDarkMode ? '#888888' : '#666666',
    textAlign: 'center',
  },
});

export default App;
