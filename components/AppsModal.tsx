import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import Icon from './Icon';
import { colors, spacing, borderRadius, typography } from '../theme';
import TVControlService from '../services/TVControlService';

interface App {
  id: string;
  name: string;
  icon: string;
  imagePath?: any;
  packageName?: string;
  command?: string;
}

interface AppsModalProps {
  visible: boolean;
  onClose: () => void;
}

const AppsModal: React.FC<AppsModalProps> = ({
  visible,
  onClose,
}) => {
  const [selectedApp, setSelectedApp] = useState<App | null>(null);

  // Sample apps data - in a real app, this would come from the TV or be configurable
  const apps: App[] = [
    {
      id: '1',
      name: 'Netflix',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/netflix.png'),
      packageName: 'com.netflix.ninja',
      command: 'netflix'
    },
    {
      id: '2',
      name: 'YouTube',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/youtube.png'),
      packageName: 'com.google.android.youtube.tv',
      command: 'youtube'
    },
    {
      id: '3',
      name: 'Prime Video',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/prime.png'),
      packageName: 'com.amazon.avod.thirdpartyclient',
      command: 'prime'
    },
    {
      id: '4',
      name: 'Disney+',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/disney.png'),
      packageName: 'com.disney.disneyplus',
      command: 'disney'
    },
    {
      id: '5',
      name: 'Hulu',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/hulu.png'),
      packageName: 'com.hulu.plus',
      command: 'hulu'
    },
    {
      id: '6',
      name: 'HBO Max',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/hbo.png'),
      packageName: 'com.hbo.hbonow',
      command: 'hbo'
    },
    {
      id: '7',
      name: 'Spotify',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/spotify.png'),
      packageName: 'com.spotify.tv.android',
      command: 'spotify'
    },
    {
      id: '8',
      name: 'Plex',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/plex.png'),
      packageName: 'com.plexapp.android',
      command: 'plex'
    },
    {
      id: '9',
      name: 'VLC',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/vlc.png'),
      packageName: 'org.videolan.vlc',
      command: 'vlc'
    },
    {
      id: '10',
      name: 'Kodi',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/kodi.png'),
      packageName: 'org.xbmc.kodi',
      command: 'kodi'
    },
    {
      id: '11',
      name: 'Settings',
      icon: 'settings',
      imagePath: require('../assets/images/apps-logo/settings.png'),
      command: 'settings'
    },
    {
      id: '12',
      name: 'Gallery',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/gallery.png'),
      command: 'gallery'
    },
    {
      id: '13',
      name: 'Apple TV+',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/appletv.png'),
      command: 'appletv'
    },
    {
      id: '14',
      name: 'Crunchyroll',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/crunchyroll.png'),
      packageName: 'com.crunchyroll.crunchyroid',
      command: 'crunchyroll'
    },
    {
      id: '15',
      name: 'Twitch',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/twitch.png'),
      packageName: 'tv.twitch.android.app',
      command: 'twitch'
    },
    {
      id: '16',
      name: 'TikTok',
      icon: 'tv',
      imagePath: require('../assets/images/apps-logo/tiktok.png'),
      packageName: 'com.zhiliaoapp.musically',
      command: 'tiktok'
    }
  ];

  const handleAppPress = async (app: App) => {
    setSelectedApp(app);
    
    try {
      // Check if TV is connected
      if (!TVControlService.isConnected()) {
        Alert.alert(
          'No TV Connected',
          'Please connect to a TV first to launch apps.',
          [{ text: 'OK' }]
        );
        return;
      }

      // Send command to launch the app
      const success = await TVControlService.sendCommand({
        type: 'LAUNCH_APP',
        action: 'launch',
        value: app.command || app.packageName || app.name.toLowerCase(),
        device: 'TV'
      });

      if (success) {
        Alert.alert(
          'App Launched',
          `Successfully launched ${app.name} on your TV.`,
          [{ text: 'OK', onPress: onClose }]
        );
      } else {
        Alert.alert(
          'Launch Failed',
          `Failed to launch ${app.name}. Please try again.`,
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error launching app:', error);
      Alert.alert(
        'Error',
        `Failed to launch ${app.name}. Please check your connection.`,
        [{ text: 'OK' }]
      );
    } finally {
      setSelectedApp(null);
    }
  };

  const renderAppItem = (app: App) => (
    <TouchableOpacity
      key={app.id}
      style={[
        styles.appItem,
        selectedApp?.id === app.id && styles.appItemSelected
      ]}
      onPress={() => handleAppPress(app)}
      activeOpacity={0.7}
      disabled={selectedApp !== null}
    >
      <View style={styles.appIconContainer}>
        {app.imagePath ? (
          // Use downloaded app logo image
          <Image 
            source={app.imagePath}
            style={[
              styles.appIconImage,
              selectedApp?.id === app.id && styles.appIconImageSelected
            ]}
            resizeMode="contain"
          />
        ) : (
          // Fallback to Icon component
          <Icon 
            name={app.icon} 
            size={32} 
            color={selectedApp?.id === app.id ? colors.primary.violet : colors.text.primary} 
          />
        )}
      </View>
      <Text style={[
        styles.appName,
        selectedApp?.id === app.id && styles.appNameSelected
      ]}>
        {app.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.modalOverlay}
        onPress={onClose}
        activeOpacity={1}
      >
        <TouchableOpacity 
          style={styles.bottomSheet}
          onPress={() => {}} // Prevent closing when touching the content
          activeOpacity={1}
        >
          {/* Handle */}
          <TouchableOpacity 
            style={styles.handleContainer}
            onPress={onClose}
            activeOpacity={0.7}
          >
            <View style={styles.handle} />
          </TouchableOpacity>
          
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Apps</Text>
          </View>

          {/* Apps Grid */}
          <ScrollView 
            style={styles.appsContainer}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.appsGrid}
          >
            {apps.map(renderAppItem)}
          </ScrollView>

          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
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
  handleContainer: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    marginBottom: spacing.lg,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: colors.text.muted,
    borderRadius: 2,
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
  appsContainer: {
    flex: 1,
  },
  appsGrid: {
    padding: spacing.lg,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  appItem: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: colors.background.tertiary,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.secondary,
    elevation: 5,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  appItemSelected: {
    backgroundColor: colors.primary.violet,
    borderColor: colors.primary.violet,
    elevation: 8,
    shadowOpacity: 0.5,
  },
  appIconContainer: {
    marginBottom: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appIconEmoji: {
    fontSize: 24,
    textAlign: 'center',
  },
  appIconImage: {
    width: 32,
    height: 32,
  },
  appIconImageSelected: {
    opacity: 0.8,
  },
  appName: {
    fontSize: typography.fontSize.sm,
    fontWeight: '600' as const,
    color: colors.text.primary,
    textAlign: 'center',
    maxWidth: '90%',
  },
  appNameSelected: {
    color: colors.text.primary,
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.secondary,
    alignItems: 'center',
  },
  closeButton: {
    backgroundColor: colors.primary.violet,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    marginHorizontal: spacing.xl,
    marginTop: spacing.lg,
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

export default AppsModal;
