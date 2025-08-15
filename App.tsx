/**
 * Magic Remote - React Native App
 * A production-ready React Native application
 *
 * @format
 */

import React, { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import DeviceScanner from './components/DeviceScanner';
import NavigationSection from './components/NavigationSection';
import MainContent from './components/MainContent';
import Icon from './components/Icon';
import GradientView from './components/GradientView';
import PairingCodeModal from './components/PairingCodeModal';
import FloatingConnectButton from './components/FloatingConnectButton';
import ConnectDevicePopup from './components/ConnectDevicePopup';
import AppsModal from './components/AppsModal';
import { colors, spacing, borderRadius, typography } from './theme';
import TVControlService, { RemoteCommand } from './services/TVControlService';
import { TVDevice } from './services/TVDiscoveryService';

const { width, height } = Dimensions.get('window');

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
        barStyle="light-content"
        backgroundColor={colors.background.primary}
        translucent={true}
      />
      <AppContent />
    </SafeAreaProvider>
  );
}

// App Content Component
function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [currentPage, setCurrentPage] = useState(1);
  const [isDeviceScannerVisible, setIsDeviceScannerVisible] = useState(false);
  const [connectedDevice, setConnectedDevice] = useState<TVDevice | null>(null);
  const [showConnectDevicePopup, setShowConnectDevicePopup] = useState(false);
  const [isAppsModalVisible, setIsAppsModalVisible] = useState(false);
  
  // Test state for PairingCodeModal
  const [showTestPairingModal, setShowTestPairingModal] = useState(false);

  const handleRemoteAction = async (action: string) => {
    if (action === 'Cast') {
      setIsDeviceScannerVisible(true);
      return;
    }

    if (action === 'Apps') {
      setIsAppsModalVisible(true);
      return;
    }

    // Check if a device is connected
    if (!TVControlService.isConnected()) {
      setShowConnectDevicePopup(true);
      return;
    }

    try {
      // Map action to remote command
      const command = mapActionToCommand(action);
      if (command) {
        const success = await TVControlService.sendCommand(command);
        if (success) {
          console.log(`Command sent successfully: ${action}`);
        } else {
          Alert.alert('Command Failed', `Failed to send ${action} command to TV.`);
        }
      } else {
        Alert.alert('Magic Remote', `${action} action triggered!`);
      }
    } catch (error) {
      console.error('Remote action error:', error);
      Alert.alert('Error', 'Failed to send command to TV.');
    }
  };

  const mapActionToCommand = (action: string): RemoteCommand | null => {
    const commandMap: { [key: string]: RemoteCommand } = {
      'Power': { type: 'power', action: 'power' },
      'Volume': { type: 'volume', action: 'volume_up' },
      'Channel': { type: 'channel', action: 'channel_up' },
      'Microphone': { type: 'media', action: 'play' },
      'Settings': { type: 'menu', action: 'menu' },
      'Mute': { type: 'volume', action: 'mute' },
      'Back': { type: 'navigation', action: 'back' },
      'Home': { type: 'navigation', action: 'home' },
      'Apps': { type: 'navigation', action: 'menu' },
      'Channels': { type: 'navigation', action: 'menu' },
      'Scroll Up': { type: 'navigation', action: 'up' },
      'Scroll Down': { type: 'navigation', action: 'down' },
      'UP': { type: 'navigation', action: 'up' },
      'DOWN': { type: 'navigation', action: 'down' },
      'LEFT': { type: 'navigation', action: 'left' },
      'RIGHT': { type: 'navigation', action: 'right' },
      'OK': { type: 'navigation', action: 'enter' },
    };

    return commandMap[action] || null;
  };

  const handleDeviceSelect = (device: TVDevice) => {
    setConnectedDevice(device);
    Alert.alert(
      'Device Connected',
      `Successfully connected to ${device.name}`,
      [{ text: 'OK' }]
    );
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleNavigation = (direction: 'previous' | 'next') => {
    if (direction === 'previous') {
      setCurrentPage(prev => prev > 1 ? prev - 1 : 3);
    } else {
      setCurrentPage(prev => prev < 3 ? prev + 1 : 1);
    }
  };

  const handleScrollUp = () => {
    handleRemoteAction('Scroll Up');
  };

  const handleScrollDown = () => {
    handleRemoteAction('Scroll Down');
  };

  const handleDirection = (direction: 'up' | 'down' | 'left' | 'right' | 'ok') => {
    handleRemoteAction(direction.toUpperCase());
  };

  const handleNumberPress = (number: number) => {
    // For number keys, we need to send the actual number
    if (TVControlService.isConnected()) {
      TVControlService.sendCommand({
        type: 'number',
        action: 'number',
        value: number.toString()
      });
    } else {
      Alert.alert('No Device Connected', 'Please connect to a TV first.');
    }
  };

  const handleFunctionPress = (functionKey: string) => {
    handleRemoteAction(`Function ${functionKey}`);
  };

  // Test functions for PairingCodeModal
  const handleTestPairingSuccess = (deviceName: string) => {
    Alert.alert('Test Success', `Successfully paired with ${deviceName}`);
    setShowTestPairingModal(false);
  };

  const handleTestPairingFailed = () => {
    Alert.alert('Test Failed', 'Pairing failed');
    setShowTestPairingModal(false);
  };

  const styles = getStyles(safeAreaInsets);

  return (
    <GradientView
      colors={colors.gradients.background}
      style={styles.container}
    >
      {/* Top Control Section */}
      <View style={styles.topSection}>
        <TouchableOpacity
          style={styles.powerButton}
          onPress={() => handleRemoteAction('Power')}
          activeOpacity={0.7}
        >
          <Icon name="power" size={24} color={colors.button.danger} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => handleRemoteAction('Menu')}
          activeOpacity={0.7}
        >
          <Text style={styles.menuText}>:: MENU</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.listButton}
          onPress={() => setShowTestPairingModal(true)}
          activeOpacity={0.7}
        >
          <Icon name="list" size={24} color={colors.text.primary} />
        </TouchableOpacity>
      </View>

      {/* Central Control Section */}
      <View style={styles.centralSection}>
        {/* Volume Control - now matches Channel Control exactly */}
        <TouchableOpacity
          style={styles.volumeControl}
          onPress={() => handleRemoteAction('Volume')}
          activeOpacity={0.7}
        >
          <Icon name="add" size={27} color={colors.primary.violet} />
          <Text style={styles.volumeText}>VOL</Text>
          <Icon name="remove" size={20} color={colors.text.primary} />
        </TouchableOpacity>

        {/* Function Buttons Grid */}
        <View style={styles.functionGrid}>
          <TouchableOpacity
            style={styles.functionButton}
            onPress={() => handleRemoteAction('Microphone')}
            activeOpacity={0.7}
          >
            <Icon name="mic" size={20} color={colors.text.primary} />
            
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.functionButton}
            onPress={() => handleRemoteAction('Cast')}
            activeOpacity={0.7}
          >
            <Icon name="cast" size={20} color={colors.text.primary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.functionButton}
            onPress={() => handleRemoteAction('Settings')}
            activeOpacity={0.7}
          >
            <Icon name="settings" size={20} color={colors.text.primary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.functionButton}
            onPress={() => handleRemoteAction('Mute')}
            activeOpacity={0.7}
          >
            <Icon name="mute" size={20} color={colors.text.primary} />
          </TouchableOpacity>
        </View>

        {/* Channel Control */}
        <TouchableOpacity
          style={styles.channelControl}
          onPress={() => handleRemoteAction('Channel')}
          activeOpacity={0.7}
        >
          <Icon name="chevronUp" size={15} color={colors.text.primary} />
          <Text style={styles.channelText}>CH</Text>
          <Icon name="chevronDown" size={15} color={colors.text.primary} />
        </TouchableOpacity>
      </View>

      {/* Navigation Section */}
      <NavigationSection
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onNavigation={handleNavigation}
      />

      {/* Main Content Section */}
      <MainContent
        currentPage={currentPage}
        onScrollUp={handleScrollUp}
        onScrollDown={handleScrollDown}
        onDirection={handleDirection}
        onNumberPress={handleNumberPress}
        onFunctionPress={handleFunctionPress}
      />

      {/* Bottom Control Section */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => handleRemoteAction('Back')}
          activeOpacity={0.7}
        >
          <Icon name="arrowBack" size={24} color={colors.text.primary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => handleRemoteAction('Home')}
          activeOpacity={0.7}
        >
          <Icon name="home" size={24} color={colors.text.primary} />
        </TouchableOpacity>
      </View>

      {/* Bottom Function Buttons */}
      <View style={styles.bottomFunctions}>
        <TouchableOpacity
          style={styles.appsButton}
          onPress={() => handleRemoteAction('Apps')}
          activeOpacity={0.7}
        >
          <Icon name="apps" size={20} color={colors.text.primary} />
          <Text style={styles.appsText}>APPS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.channelsButton}
          onPress={() => handleRemoteAction('Channels')}
          activeOpacity={0.7}
        >
          <Icon name="tv" size={20} color={colors.text.primary} />
          <Text style={styles.channelsText}>CHANNELS</Text>
        </TouchableOpacity>
      </View>

      {/* Connected Device Indicator */}
      {connectedDevice && (
        <View style={styles.connectedDeviceIndicator}>
          <View style={styles.connectedDeviceInfo}>
            <Icon name="cast" size={16} color={colors.status.success} />
            <Text style={styles.connectedDeviceText}>
              Connected to: {connectedDevice.name}
            </Text>
            <TouchableOpacity
              style={styles.disconnectButton}
              onPress={() => {
                TVControlService.disconnect();
                setConnectedDevice(null);
                Alert.alert('Disconnected', `Disconnected from ${connectedDevice.name}`);
              }}
              activeOpacity={0.7}
            >
              <Icon name="settings" size={12} color={colors.status.error} />
            </TouchableOpacity>
          </View>
          <Text style={styles.connectedDeviceDetails}>
            {connectedDevice.manufacturer} • {connectedDevice.ipAddress}
          </Text>
        </View>
      )}

      {/* Test Pairing Modal */}
      <PairingCodeModal
        visible={showTestPairingModal}
        deviceName="Test Device"
        onClose={() => setShowTestPairingModal(false)}
        onPairingSuccess={handleTestPairingSuccess}
        onPairingFailed={handleTestPairingFailed}
      />

      {/* Device Scanner Modal */}
      <DeviceScanner
        visible={isDeviceScannerVisible}
        onClose={() => setIsDeviceScannerVisible(false)}
        onDeviceSelect={handleDeviceSelect}
      />

      {/* Apps Modal */}
      <AppsModal
        visible={isAppsModalVisible}
        onClose={() => setIsAppsModalVisible(false)}
      />

      {/* Floating Connect Button - Shows when no device is connected */}
      <FloatingConnectButton
        visible={!connectedDevice && !isDeviceScannerVisible}
        onPress={() => setIsDeviceScannerVisible(true)}
      />

      {/* Connect Device Popup */}
      <ConnectDevicePopup
        visible={showConnectDevicePopup}
        onClose={() => setShowConnectDevicePopup(false)}
        onConnect={() => {
          setShowConnectDevicePopup(false);
          setIsDeviceScannerVisible(true);
        }}
      />
    </GradientView>
  );
}

// Styles
const getStyles = (safeAreaInsets: any) => StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: safeAreaInsets.top,
    paddingBottom: safeAreaInsets.bottom,
    paddingLeft: safeAreaInsets.left,
    paddingRight: safeAreaInsets.right,
  },
  topSection: {
    backgroundColor: colors.background.quaternary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  powerButton: {
    width: 50,
    height: 50,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.xxl,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.glowing,
    boxShadow: `0 0 10px 0 ${colors.border.glowing}`,
  },
  menuButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  menuText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.sm,
    fontWeight: '700' as const,
    letterSpacing: typography.letterSpacing.wide,
  },
  listButton: {
    width: 50,
    height: 50,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.xxl,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  centralSection: {
    backgroundColor: colors.background.quaternary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  volumeControl: {
    width: 60,
    height: 200,
    borderRadius: borderRadius.xxxl,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    // Enhanced 3D effect with multiple shadow layers
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    // Multiple shadow effect for 3D appearance
    borderWidth: 2,
    borderColor: colors.border.primary,
    // Additional 3D styling
    position: 'relative',
    // Inner shadow effect using border gradients
    borderTopWidth: 1,
    borderTopColor: colors.border.secondary,
    borderLeftWidth: 1,
    borderLeftColor: colors.border.secondary,
    borderRightWidth: 3,
    borderRightColor: colors.background.primary,
    borderBottomWidth: 3,
    borderBottomColor: colors.background.primary,
    // Transform for subtle 3D tilt
    transform: [{ rotateX: '2deg' }, { rotateY: '1deg' }],
  },
  volumeText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.primary,
    fontWeight: '700' as const,
    letterSpacing: typography.letterSpacing.wide,
  },
  functionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    width: 200,
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.background.secondary,
    boxShadow: `0 0 10px 0 ${colors.border.glowing}`,
  },
  functionButton: {
    width: 80,
    height: 80,
    backgroundColor: colors.background.quinary,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  channelControl: {
    width: 65,
    height: 200,
    borderRadius: borderRadius.xxxl,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.lg, // Enhanced 3D effect with multiple shadow layers
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    // Multiple shadow effect for 3D appearance
    borderWidth: 2,
    borderColor: colors.border.primary,
    // Additional 3D styling
    position: 'relative',
    // Inner shadow effect using border gradients
    borderTopWidth: 1,
    borderTopColor: colors.border.secondary,
    borderLeftWidth: 1,
    borderLeftColor: colors.border.secondary,
    borderRightWidth: 3,
    borderRightColor: colors.background.primary,
    borderBottomWidth: 3,
    borderBottomColor: colors.background.primary,
    // Transform for subtle 3D tilt
    transform: [{ rotateX: '2deg' }, { rotateY: '1deg' }],
  },
  channelText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.primary,
    fontWeight: '700' as const,
    letterSpacing: typography.letterSpacing.wide,
  },
  bottomSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  backButton: {
    width: 60,
    height: 50,
    backgroundColor: colors.background.secondary,
    borderTopLeftRadius: borderRadius.xxl,
    borderBottomLeftRadius: borderRadius.xxl,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  homeButton: {
    width: 60,
    height: 50,
    backgroundColor: colors.background.secondary,
    borderTopRightRadius: borderRadius.xxl,
    borderBottomRightRadius: borderRadius.xxl,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  bottomFunctions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
  },
  appsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.xl,
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  appsText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    fontWeight: '700' as const,
    marginLeft: spacing.sm,
    letterSpacing: typography.letterSpacing.wide,
  },
  channelsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.xl,
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  channelsText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    fontWeight: '700' as const,
    marginLeft: spacing.sm,
    letterSpacing: typography.letterSpacing.wide,
  },
  connectedDeviceIndicator: {
    position: 'absolute',
    bottom: spacing.sm,
    left: spacing.xl,
    right: spacing.xl,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 2,
    borderColor: colors.status.success,
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  connectedDeviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  connectedDeviceText: {
    color: colors.status.success,
    fontSize: typography.fontSize.sm,
    fontWeight: '600' as const,
    marginLeft: spacing.sm,
  },
  disconnectButton: {
    marginLeft: spacing.sm,
    padding: spacing.xs,
  },
  connectedDeviceDetails: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.xs,
    textAlign: 'center',
  },
});

export default App;
