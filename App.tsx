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
  Dimensions,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import DeviceScanner from './src/components/DeviceScanner';
import TabNavigation from './src/components/TabNavigation';
import Icon from './src/components/Icon';

import PairingCodeModal from './src/components/PairingCodeModal';
import FloatingConnectButton from './src/components/FloatingConnectButton';
import ConnectDevicePopup from './src/components/ConnectDevicePopup';
import AppsModal from './src/components/AppsModal';
import { colors, spacing, borderRadius, typography, shadows } from './src/theme';
import { useResponsive } from './src/utils/useResponsive';
import TVControlService, { RemoteCommand } from './src/services/TVControlService';
import { TVDevice } from './src/services/TVDiscoveryService';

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
        translucent={false}
      />
      <AppContent />
    </SafeAreaProvider>
  );
}

// App Content Component
function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const responsive = useResponsive();
  const [currentPage, setCurrentPage] = useState(1);
  const [isDeviceScannerVisible, setIsDeviceScannerVisible] = useState(false);
  const [connectedDevice, setConnectedDevice] = useState<TVDevice | null>(null);
  const [showConnectDevicePopup, setShowConnectDevicePopup] = useState(false);
  const [isAppsModalVisible, setIsAppsModalVisible] = useState(false);
  
  // Test state for PairingCodeModal
  const [showTestPairingModal, setShowTestPairingModal] = useState(false);
  
  // Interactive button states
  const [powerPressed, setPowerPressed] = useState(false);
  const [menuPressed, setMenuPressed] = useState(false);
  const [listPressed, setListPressed] = useState(false);
  const [volumeUpPressed, setVolumeUpPressed] = useState(false);
  const [volumeDownPressed, setVolumeDownPressed] = useState(false);
  const [micPressed, setMicPressed] = useState(false);
  const [castPressed, setCastPressed] = useState(false);
  const [settingsPressed, setSettingsPressed] = useState(false);
  const [mutePressed, setMutePressed] = useState(false);
  const [channelUpPressed, setChannelUpPressed] = useState(false);
  const [channelDownPressed, setChannelDownPressed] = useState(false);
  const [backPressed, setBackPressed] = useState(false);
  const [homePressed, setHomePressed] = useState(false);
  const [appsPressed, setAppsPressed] = useState(false);
  const [channelsPressed, setChannelsPressed] = useState(false);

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





  // Test functions for PairingCodeModal
  const handleTestPairingSuccess = (deviceName: string) => {
    Alert.alert('Test Success', `Successfully paired with ${deviceName}`);
    setShowTestPairingModal(false);
  };

  const handleTestPairingFailed = () => {
    Alert.alert('Test Failed', 'Pairing failed');
    setShowTestPairingModal(false);
  };

  const styles = getStyles(safeAreaInsets, responsive);

  return (
    <View style={[styles.container, { backgroundColor: colors.background.primary }]}>
      {/* Top Control Section */}
      <View style={styles.topSection}>
        <TouchableOpacity
          style={[
            styles.powerButton,
            powerPressed && {
              transform: [{ scale: 0.95 }],
              elevation: 6,
              shadowOffset: { width: 0, height: 3 },
            }
          ]}
          onPress={() => handleRemoteAction('Power')}
          onPressIn={() => setPowerPressed(true)}
          onPressOut={() => setPowerPressed(false)}
          activeOpacity={1}
        >
          <Icon name="power" size={24} color={colors.button.danger} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.menuButton,
            menuPressed && {
              transform: [{ scale: 0.95 }],
              elevation: 6,
              shadowOffset: { width: 0, height: 3 },
            }
          ]}
          onPress={() => handleRemoteAction('Menu')}
          onPressIn={() => setMenuPressed(true)}
          onPressOut={() => setMenuPressed(false)}
          activeOpacity={1}
        >
          <Text style={styles.menuText}>:: MENU</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.listButton,
            listPressed && {
              transform: [{ scale: 0.95 }],
              elevation: 6,
              shadowOffset: { width: 0, height: 3 },
            }
          ]}
          onPress={() => setShowTestPairingModal(true)}
          onPressIn={() => setListPressed(true)}
          onPressOut={() => setListPressed(false)}
          activeOpacity={1}
        >
          <Icon name="list" size={24} color={colors.text.primary} />
        </TouchableOpacity>
      </View>

      {/* Central Control Section */}
      <View style={styles.centralSection}>
        {/* Volume Control - now matches Channel Control exactly */}
        <TouchableOpacity
          style={[
            styles.volChControl,
            (volumeUpPressed || volumeDownPressed) && {
              transform: [{ scale: 0.98 }],
              elevation: 8,
              shadowOffset: { width: 0, height: 4 },
            }
          ]}
          onPress={() => handleRemoteAction('Volume')}
          onPressIn={() => setVolumeUpPressed(true)}
          onPressOut={() => setVolumeUpPressed(false)}
          activeOpacity={1}
        >
          <Icon name="add" size={27} color={colors.primary.violet} />
          <Text style={styles.volumeText}>VOL</Text>
          <Icon name="remove" size={20} color={colors.text.primary} />
        </TouchableOpacity>

        {/* Function Buttons Grid */}
        <View style={styles.functionGrid}>
          <TouchableOpacity
            style={[
              styles.functionButton,
              micPressed && {
                transform: [{ scale: 0.95 }],
                elevation: 8,
                shadowOffset: { width: 0, height: 4 },
              }
            ]}
            onPress={() => handleRemoteAction('Microphone')}
            onPressIn={() => setMicPressed(true)}
            onPressOut={() => setMicPressed(false)}
            activeOpacity={1}
          >
            <Icon name="mic" size={20} color={colors.text.primary} />
            
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.functionButton,
              castPressed && {
                transform: [{ scale: 0.95 }],
                elevation: 8,
                shadowOffset: { width: 0, height: 4 },
              }
            ]}
            onPress={() => handleRemoteAction('Cast')}
            onPressIn={() => setCastPressed(true)}
            onPressOut={() => setCastPressed(false)}
            activeOpacity={1}
          >
            <Icon name="cast" size={20} color={colors.text.primary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.functionButton,
              settingsPressed && {
                transform: [{ scale: 0.95 }],
                elevation: 8,
                shadowOffset: { width: 0, height: 4 },
              }
            ]}
            onPress={() => handleRemoteAction('Settings')}
            onPressIn={() => setSettingsPressed(true)}
            onPressOut={() => setSettingsPressed(false)}
            activeOpacity={1}
          >
            <Icon name="settings" size={20} color={colors.text.primary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.functionButton,
              mutePressed && {
                transform: [{ scale: 0.95 }],
                elevation: 8,
                shadowOffset: { width: 0, height: 4 },
              }
            ]}
            onPress={() => handleRemoteAction('Mute')}
            onPressIn={() => setMutePressed(true)}
            onPressOut={() => setMutePressed(false)}
            activeOpacity={1}
          >
            <Icon name="mute" size={20} color={colors.text.primary} />
          </TouchableOpacity>
        </View>

        {/* Channel Control */}
        <TouchableOpacity
          style={[
            styles.volChControl,
            (channelUpPressed || channelDownPressed) && {
              transform: [{ scale: 0.98 }],
              elevation: 8,
              shadowOffset: { width: 0, height: 4 },
            }
          ]}
          onPress={() => handleRemoteAction('Channel')}
          onPressIn={() => setChannelUpPressed(true)}
          onPressOut={() => setChannelUpPressed(false)}
          activeOpacity={1}
        >
          <Icon name="chevronUp" size={15} color={colors.text.primary} />
          <Text style={styles.channelText}>CH</Text>
          <Icon name="chevronDown" size={15} color={colors.text.primary} />
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <TabNavigation
        currentTab={currentPage}
        onTabChange={handlePageChange}
      />



      {/* Bottom Control Section */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={[
            styles.backButton,
            backPressed && {
              transform: [{ scale: 0.95 }],
              elevation: 8,
              shadowOffset: { width: 0, height: 4 },
            }
          ]}
          onPress={() => handleRemoteAction('Back')}
          onPressIn={() => setBackPressed(true)}
          onPressOut={() => setBackPressed(false)}
          activeOpacity={1}
        >
          <Icon name="arrowBack" size={24} color={colors.text.primary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.homeButton,
            homePressed && {
              transform: [{ scale: 0.95 }],
              elevation: 8,
              shadowOffset: { width: 0, height: 4 },
            }
          ]}
          onPress={() => handleRemoteAction('Home')}
          onPressIn={() => setHomePressed(true)}
          onPressOut={() => setHomePressed(false)}
          activeOpacity={1}
        >
          <Icon name="home" size={24} color={colors.text.primary} />
        </TouchableOpacity>
      </View>

      {/* Bottom Function Buttons */}
      <View style={styles.bottomFunctions}>
        <TouchableOpacity
          style={[
            styles.appsButton,
            appsPressed && {
              transform: [{ scale: 0.95 }],
              elevation: 8,
              shadowOffset: { width: 0, height: 4 },
            }
          ]}
          onPress={() => handleRemoteAction('Apps')}
          onPressIn={() => setAppsPressed(true)}
          onPressOut={() => setAppsPressed(false)}
          activeOpacity={1}
        >
          <Icon name="apps" size={20} color={colors.text.primary} />
          <Text style={styles.appsText}>APPS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.channelsButton,
            channelsPressed && {
              transform: [{ scale: 0.95 }],
              elevation: 8,
              shadowOffset: { width: 0, height: 4 },
            }
          ]}
          onPress={() => handleRemoteAction('Channels')}
          onPressIn={() => setChannelsPressed(true)}
          onPressOut={() => setChannelsPressed(false)}
          activeOpacity={1}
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
    </View>
  );
}

// Styles
const getStyles = (safeAreaInsets: any, responsive: any) => StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: safeAreaInsets.top,
    paddingBottom: safeAreaInsets.bottom,
    paddingLeft: safeAreaInsets.left,
    paddingRight: safeAreaInsets.right,
  },
  topSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsive.isTablet ? spacing.xxl : spacing.xl,
    paddingVertical: responsive.isTablet ? spacing.xl : spacing.lg,
  },
  powerButton: {
    width: responsive.isTablet ? 60 : 50,
    height: responsive.isTablet ? 60 : 50,
    backgroundColor: colors.button.primary,
    borderRadius: borderRadius.xxl,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.glowing,
    boxShadow: `0 0 1px 0 ${colors.border.glowing}`,
  },
  menuButton: {
    width: 100,
    height: 50,
    backgroundColor: colors.button.primary,
    borderRadius: borderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  menuText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    fontWeight: '700' as const,
    letterSpacing: typography.letterSpacing.wide,
  },
  listButton: {
    width: 50,
    height: 50,
    backgroundColor: colors.button.primary,
    borderRadius: borderRadius.xxl,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  centralSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  volChControl: {
    backgroundColor: colors.background.primary,
    width: 60,
    height: 180,
    borderRadius: borderRadius.xxxl,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    // Enhanced 3D effect
    elevation: 12,
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    borderWidth: 2,
    borderColor: colors.border.primary,
    // 3D border effects
    borderTopWidth: 1,
    borderTopColor: colors.border.secondary,
    borderLeftWidth: 1,
    borderLeftColor: colors.border.secondary,
    borderRightWidth: 3,
    borderRightColor: colors.border.sharp,
    borderBottomWidth: 3,
    borderBottomColor: colors.border.sharp,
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
  },
  functionButton: {
    width: 80,
    height: 80,
    backgroundColor: colors.button.primary,
    borderRadius: borderRadius.xxxl,
    justifyContent: 'center',
    alignItems: 'center',
    // Enhanced 3D effect
    elevation: 12,
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    borderWidth: 2,
    borderColor: colors.border.primary,
    // 3D border effects
    borderTopWidth: 1,
    borderTopColor: colors.border.secondary,
    borderLeftWidth: 1,
    borderLeftColor: colors.border.secondary,
    borderRightWidth: 3,
    borderRightColor: colors.border.sharp,
    borderBottomWidth: 3,
    borderBottomColor: colors.border.sharp,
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
    backgroundColor: colors.button.primary,
    borderTopLeftRadius: borderRadius.xxl,
    borderBottomLeftRadius: borderRadius.xxl,
    justifyContent: 'center',
    alignItems: 'center',
    // Enhanced 3D effect
    elevation: 12,
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    borderWidth: 2,
    borderColor: colors.border.primary,
    // 3D border effects
    borderTopWidth: 1,
    borderTopColor: colors.border.secondary,
    borderLeftWidth: 1,
    borderLeftColor: colors.border.secondary,
    borderRightWidth: 3,
    borderRightColor: colors.border.sharp,
    borderBottomWidth: 3,
    borderBottomColor: colors.border.sharp,
  },
  homeButton: {
    width: 60,
    height: 50,
    backgroundColor: colors.button.primary,
    borderTopRightRadius: borderRadius.xxl,
    borderBottomRightRadius: borderRadius.xxl,
    justifyContent: 'center',
    alignItems: 'center',
    // Enhanced 3D effect
    elevation: 12,
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    borderWidth: 2,
    borderColor: colors.border.primary,
    // 3D border effects
    borderTopWidth: 1,
    borderTopColor: colors.border.secondary,
    borderLeftWidth: 1,
    borderLeftColor: colors.border.secondary,
    borderRightWidth: 3,
    borderRightColor: colors.border.sharp,
    borderBottomWidth: 3,
    borderBottomColor: colors.border.sharp,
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
    backgroundColor: colors.button.primary,
    borderRadius: borderRadius.xl,
    // Enhanced 3D effect
    elevation: 12,
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    borderWidth: 2,
    borderColor: colors.border.primary,
    // 3D border effects
    borderTopWidth: 1,
    borderTopColor: colors.border.secondary,
    borderLeftWidth: 1,
    borderLeftColor: colors.border.secondary,
    borderRightWidth: 3,
    borderRightColor: colors.border.sharp,
    borderBottomWidth: 3,
    borderBottomColor: colors.border.sharp,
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
    backgroundColor: colors.button.primary,
    borderRadius: borderRadius.xl,
    // Enhanced 3D effect
    elevation: 12,
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    borderWidth: 2,
    borderColor: colors.border.primary,
    // 3D border effects
    borderTopWidth: 1,
    borderTopColor: colors.border.secondary,
    borderLeftWidth: 1,
    borderLeftColor: colors.border.secondary,
    borderRightWidth: 3,
    borderRightColor: colors.border.sharp,
    borderBottomWidth: 3,
    borderBottomColor: colors.border.sharp,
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
    shadowColor: colors.shadow.primary,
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
