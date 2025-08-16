import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import Modal from './Modal';
import Button from './Button';
import ResponsiveGrid from './ResponsiveGrid';
import { colors, spacing, borderRadius, typography } from '../theme';
import { modalStyles, textStyles } from '../theme/sharedStyles';
import TVControlService from '../services/TVControlService';
import { App, AppsModalProps } from '../types';
import Icon from './Icon';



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
      imagePath: require('../../assets/images/apps-logo/netflix.png'),
      packageName: 'com.netflix.ninja',
      command: 'netflix'
    },
    {
      id: '2',
      name: 'YouTube',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/youtube.png'),
      packageName: 'com.google.android.youtube.tv',
      command: 'youtube'
    },
    {
      id: '3',
      name: 'Prime Video',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/prime.png'),
      packageName: 'com.amazon.avod.thirdpartyclient',
      command: 'prime'
    },
    {
      id: '4',
      name: 'Disney+',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/disney.png'),
      packageName: 'com.disney.disneyplus',
      command: 'disney'
    },
    {
      id: '5',
      name: 'Hulu',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/hulu.png'),
      packageName: 'com.hulu.plus',
      command: 'hulu'
    },
    {
      id: '6',
      name: 'HBO Max',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/hbo.png'),
      packageName: 'com.hbo.hbonow',
      command: 'hbo'
    },
    {
      id: '7',
      name: 'Spotify',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/spotify.png'),
      packageName: 'com.spotify.tv.android',
      command: 'spotify'
    },
    {
      id: '8',
      name: 'Plex',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/plex.png'),
      packageName: 'com.plexapp.android',
      command: 'plex'
    },
    {
      id: '9',
      name: 'VLC',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/vlc.png'),
      packageName: 'org.videolan.vlc',
      command: 'vlc'
    },
    {
      id: '10',
      name: 'Kodi',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/kodi.png'),
      packageName: 'org.xbmc.kodi',
      command: 'kodi'
    },
    {
      id: '11',
      name: 'Settings',
      icon: 'settings',
      imagePath: require('../../assets/images/apps-logo/settings.png'),
      command: 'settings'
    },
    {
      id: '12',
      name: 'Gallery',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/gallery.png'),
      command: 'gallery'
    },
    {
      id: '13',
      name: 'Apple TV+',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/appletv.png'),
      command: 'appletv'
    },
    {
      id: '14',
      name: 'Crunchyroll',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/crunchyroll.png'),
      packageName: 'com.crunchyroll.crunchyroid',
      command: 'crunchyroll'
    },
    {
      id: '15',
      name: 'Twitch',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/twitch.png'),
      packageName: 'tv.twitch.android.app',
      command: 'twitch'
    },
    {
      id: '16',
      name: 'TikTok',
      icon: 'tv',
      imagePath: require('../../assets/images/apps-logo/tiktok.png'),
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
    <Modal visible={visible} onClose={onClose}>
      {/* Header */}
      <View style={modalStyles.header}>
        <Text style={modalStyles.title}>Apps</Text>
      </View>

          {/* Apps Grid */}
          <ScrollView 
            style={styles.appsContainer}
            showsVerticalScrollIndicator={false}
          >
            <ResponsiveGrid spacing={16}>
              {apps.map(renderAppItem)}
            </ResponsiveGrid>
          </ScrollView>

          {/* Close Button */}
          <Button title="Close" onPress={onClose} variant="primary" style={styles.closeButton} />
    </Modal>
  );
};

const styles = StyleSheet.create({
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
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.secondary,
    elevation: 5,
    shadowColor: colors.shadow.primary,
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
  closeButton: {
    marginHorizontal: spacing.xl,
    marginTop: spacing.lg,
  },
});

export default AppsModal;
