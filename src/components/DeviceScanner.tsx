import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';
import Icon from './Icon';
import { colors, spacing, borderRadius, typography } from '../theme';
import PairingCodeModal from './PairingCodeModal';
import TVDiscoveryService, { TVDevice } from '../services/TVDiscoveryService';
import TVControlService from '../services/TVControlService';

interface DeviceScannerProps {
  visible: boolean;
  onClose: () => void;
  onDeviceSelect: (device: TVDevice) => void;
}

const DeviceScanner: React.FC<DeviceScannerProps> = ({
  visible,
  onClose,
  onDeviceSelect,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [devices, setDevices] = useState<TVDevice[]>([]);
  const [showPairingModal, setShowPairingModal] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState<TVDevice | null>(null);
  const [pressedDeviceId, setPressedDeviceId] = useState<string | null>(null);
  const scanProgress = new Animated.Value(0);

  // Real device discovery
  const startDeviceDiscovery = async () => {
    try {
      setIsScanning(true);
      setDevices([]);
      
      console.log('Starting TV discovery...');
      const discoveredDevices = await TVDiscoveryService.startScan();
      
      console.log(`Found ${discoveredDevices.length} devices:`, discoveredDevices);
      setDevices(discoveredDevices);
    } catch (error) {
      console.error('Device discovery error:', error);
      Alert.alert('Discovery Error', 'Failed to scan for devices. Please check your network connection.');
    } finally {
      setIsScanning(false);
    }
  };

  useEffect(() => {
    if (visible) {
      startDeviceDiscovery();
      
      // Start scanning animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(scanProgress, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: false,
          }),
          Animated.timing(scanProgress, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: false,
          }),
        ])
      ).start();
    } else {
      setIsScanning(false);
      scanProgress.stopAnimation();
      TVDiscoveryService.stopScan();
    }
  }, [visible]);

  const handleDevicePress = (device: TVDevice) => {
    console.log('Device pressed:', device.name, 'Connected:', device.isConnected);
    
    if (device.isConnected) {
      Alert.alert(
        'Disconnect Device',
        `Do you want to disconnect from ${device.name}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Disconnect', 
            style: 'destructive',
            onPress: async () => {
              // Disconnect from TV control service
              TVControlService.disconnect();
              
              // Update device connection status
              const updatedDevices = devices.map(d => 
                d.id === device.id ? { ...d, isConnected: false } : d
              );
              setDevices(updatedDevices);
              
              console.log(`Disconnected from ${device.name}`);
            }
          },
        ]
      );
    } else {
      // Show pairing modal for unconnected devices
      console.log('Setting selected device and showing pairing modal');
      setSelectedDevice(device);
      setShowPairingModal(true);
    }
  };

  const handlePairingSuccess = async (deviceName: string) => {
    const device = devices.find(d => d.name === deviceName);
    if (!device) return;

    try {
      // Connect to the TV using the control service
      const connected = await TVControlService.connectToDevice(device);
      
      if (connected) {
        // Update device connection status
        const updatedDevices = devices.map(d => 
          d.name === deviceName ? { ...d, isConnected: true } : d
        );
        setDevices(updatedDevices);
        
        // Notify parent component
        const connectedDevice = updatedDevices.find(d => d.name === deviceName);
        if (connectedDevice) {
          onDeviceSelect(connectedDevice);
        }
        
        console.log(`Successfully connected to ${deviceName}`);
      } else {
        Alert.alert('Connection Failed', `Failed to connect to ${deviceName}. Please try again.`);
      }
    } catch (error) {
      console.error('Connection error:', error);
      Alert.alert('Connection Error', 'An error occurred while connecting to the device.');
    } finally {
      // Close the scanner
      onClose();
    }
  };

  const handlePairingFailed = () => {
    // Reset selected device
    setSelectedDevice(null);
    setShowPairingModal(false);
  };

  const renderDeviceItem = (device: TVDevice) => (
    <Animated.View
      key={device.id}
      style={[
        styles.deviceItem,
        device.isConnected && styles.connectedDeviceItem,
        {
          transform: [
            {
              scale: pressedDeviceId === device.id ? 0.98 : 1,
            },
          ],
        },
      ]}
    >
      <TouchableOpacity
        style={styles.deviceTouchable}
        onPress={() => handleDevicePress(device)}
        onPressIn={() => setPressedDeviceId(device.id)}
        onPressOut={() => setPressedDeviceId(null)}
        activeOpacity={1}
      >
      <View style={styles.deviceInfo}>
        <Text style={styles.deviceName}>{device.name}</Text>
        <Text style={styles.deviceType}>{device.type}</Text>
        {device.manufacturer && (
          <Text style={styles.deviceDetails}>
            {device.manufacturer} • {device.ipAddress}
          </Text>
        )}
      </View>
      <View style={styles.deviceStatus}>
        {device.isConnected ? (
          <View style={styles.connectedIndicator}>
            <Icon name="ok" size={16} color={colors.status.success} />
            <Text style={styles.connectedText}>Connected</Text>
          </View>
        ) : (
          <Icon name="chevronRight" size={20} color={colors.text.secondary} />
        )}
      </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <>
      <Modal
        visible={visible}
        animationType="slide"
        transparent={true}
        onRequestClose={onClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.bottomSheet}>
            {/* Handle */}
            <View style={styles.handle} />
            
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>Connect to Device</Text>
              <TouchableOpacity style={styles.helpButton} onPress={() => Alert.alert('Help', 'Tap on a device to connect to it. You may need to enter a pairing code.')}>
                <Icon name="help" size={20} color={colors.text.primary} />
              </TouchableOpacity>
            </View>

            {/* Scanning State */}
            {isScanning && (
              <View style={styles.scanningContainer}>
                <Animated.View style={[styles.scanningIcon, { opacity: scanProgress }]}>
                  <Icon name="cast" size={40} color={colors.primary.violet} />
                </Animated.View>
                <Text style={styles.scanningText}>Scanning for devices...</Text>
                <Text style={styles.scanningSubtext}>Looking for smart TVs on your network</Text>
              </View>
            )}

            {/* Device List */}
            <ScrollView style={styles.deviceList} showsVerticalScrollIndicator={false}>
              {devices.length > 0 ? (
                devices.map(renderDeviceItem)
              ) : !isScanning ? (
                <View style={styles.emptyState}>
                  <Icon name="tv" size={40} color={colors.text.muted} />
                  <Text style={styles.emptyText}>No devices found</Text>
                  <Text style={styles.emptySubtext}>Make sure your TV is on the same Wi-Fi network</Text>
                  <Text style={styles.emptySubtext}>Demo: Try scanning again to see simulated devices</Text>
                </View>
              ) : null}
            </ScrollView>

            {/* Close Button */}
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Pairing Code Modal */}
      <PairingCodeModal
        visible={showPairingModal}
        deviceName={selectedDevice?.name || ''}
        onClose={() => {
          setShowPairingModal(false);
          setSelectedDevice(null);
        }}
        onPairingSuccess={handlePairingSuccess}
        onPairingFailed={handlePairingFailed}
      />
    </>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    backgroundColor: colors.background.secondary,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    maxHeight: '80%',
    elevation: 20,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: colors.text.muted,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: '700' as const,
    color: colors.text.primary,
    letterSpacing: typography.letterSpacing.wide,
  },
  helpButton: {
    width: 40,
    height: 40,
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.secondary,
  },
  scanningContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  scanningIcon: {
    marginBottom: spacing.md,
  },
  scanningText: {
    fontSize: typography.fontSize.md,
    color: colors.text.secondary,
    fontWeight: '500' as const,
  },
  scanningSubtext: {
    fontSize: typography.fontSize.sm,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  deviceList: {
    paddingHorizontal: spacing.xl,
  },
  deviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.secondary,
  },
  connectedDeviceItem: {
    borderColor: colors.status.success,
    borderWidth: 2,
  },
  deviceTouchable: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: typography.fontSize.md,
    fontWeight: '600' as const,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  deviceType: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
  deviceDetails: {
    fontSize: typography.fontSize.xs,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  deviceStatus: {
    alignItems: 'center',
  },
  connectedIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  connectedText: {
    fontSize: typography.fontSize.sm,
    color: colors.status.success,
    fontWeight: '600' as const,
    marginLeft: spacing.xs,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyText: {
    fontSize: typography.fontSize.lg,
    color: colors.text.secondary,
    fontWeight: '600' as const,
    marginTop: spacing.md,
  },
  emptySubtext: {
    fontSize: typography.fontSize.sm,
    color: colors.text.muted,
    textAlign: 'center',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  closeButton: {
    backgroundColor: colors.primary.violet,
    marginHorizontal: spacing.xl,
    marginTop: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    elevation: 5,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  closeButtonText: {
    fontSize: typography.fontSize.md,
    fontWeight: '600' as const,
    color: colors.text.primary,
  },
});

export default DeviceScanner;
