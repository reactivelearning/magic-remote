import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from './Icon';
import { colors, spacing, borderRadius, typography } from '../theme';

interface TrackpadSectionProps {
  onScrollUp: () => void;
  onScrollDown: () => void;
}

const TrackpadSection: React.FC<TrackpadSectionProps> = ({
  onScrollUp,
  onScrollDown,
}) => {
  return (
    <View style={styles.trackpadSection}>
      <View style={styles.trackpad}>
        {/* Grid dots */}
        <View style={styles.trackpadGrid}>
          {Array.from({ length: 80 }, (_, i) => (
            <View key={i} style={styles.gridDot} />
          ))}
        </View>
        
        {/* Scrollbar */}
        <View style={styles.scrollbar}>
          <TouchableOpacity
            style={styles.scrollButton}
            onPress={onScrollUp}
            activeOpacity={0.7}
          >
            <Icon name="chevronUp" size={12} color={colors.text.primary} />
          </TouchableOpacity>
          <View style={styles.scrollTrack} />
          <TouchableOpacity
            style={styles.scrollButton}
            onPress={onScrollDown}
            activeOpacity={0.7}
          >
            <Icon name="chevronDown" size={12} color={colors.text.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  trackpadSection: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
  },
  trackpad: {
    flex: 1,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    flexDirection: 'row',
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  trackpadGrid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: spacing.xl,
  },
  gridDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: colors.text.muted,
    margin: 2,
  },
  scrollbar: {
    width: 30,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  scrollButton: {
    width: 20,
    height: 20,
    backgroundColor: colors.background.tertiary,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.secondary,
  },
  scrollTrack: {
    width: 4,
    height: 60,
    backgroundColor: colors.background.tertiary,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: colors.border.secondary,
  },
});

export default TrackpadSection;
