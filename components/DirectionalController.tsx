import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from './Icon';
import { colors, spacing, borderRadius, typography } from '../theme';

interface DirectionalControllerProps {
  onDirection: (direction: 'up' | 'down' | 'left' | 'right' | 'ok') => void;
}

const DirectionalController: React.FC<DirectionalControllerProps> = ({
  onDirection,
}) => {
  return (
    <View style={styles.directionalSection}>
      <View style={styles.directionalContainer}>
        {/* Top row */}
        <View style={styles.directionalRow}>
          <View style={styles.spacer} />
          <TouchableOpacity
            style={styles.directionalButton}
            onPress={() => onDirection('up')}
            activeOpacity={0.7}
          >
            <Icon name="up" size={24} color={colors.text.primary} />
          </TouchableOpacity>
          <View style={styles.spacer} />
        </View>

        {/* Middle row */}
        <View style={styles.directionalRow}>
          <TouchableOpacity
            style={styles.directionalButton}
            onPress={() => onDirection('left')}
            activeOpacity={0.7}
          >
            <Icon name="left" size={24} color={colors.text.primary} />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.okButton}
            onPress={() => onDirection('ok')}
            activeOpacity={0.7}
          >
            <Icon name="ok" size={20} color={colors.text.primary} />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.directionalButton}
            onPress={() => onDirection('right')}
            activeOpacity={0.7}
          >
            <Icon name="right" size={24} color={colors.text.primary} />
          </TouchableOpacity>
        </View>

        {/* Bottom row */}
        <View style={styles.directionalRow}>
          <View style={styles.spacer} />
          <TouchableOpacity
            style={styles.directionalButton}
            onPress={() => onDirection('down')}
            activeOpacity={0.7}
          >
            <Icon name="down" size={24} color={colors.text.primary} />
          </TouchableOpacity>
          <View style={styles.spacer} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  directionalSection: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
  },
  directionalContainer: {
    flex: 1,
    backgroundColor: colors.background.quaternary,
    borderRadius: borderRadius.lg,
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
  directionalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  directionalButton: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.xxl,
    backgroundColor: colors.button.primary,
    justifyContent: 'center',
    alignItems: 'center',
    margin: spacing.sm,
    elevation: 5,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: colors.border.secondary,
  },
  okButton: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.xxxl,
    backgroundColor: colors.primary.violet,
    justifyContent: 'center',
    alignItems: 'center',
    margin: spacing.sm,
    elevation: 8,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  spacer: {
    width: 50,
    height: 50,
  },
});

export default DirectionalController;
