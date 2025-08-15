import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from './Icon';
import { colors, spacing, borderRadius, typography } from '../theme';

interface NavigationSectionProps {
  currentPage: number;
  onPageChange: (page: number) => void;
  onNavigation: (direction: 'previous' | 'next') => void;
}

const NavigationSection: React.FC<NavigationSectionProps> = ({
  currentPage,
  onPageChange,
  onNavigation,
}) => {
  const totalPages = 3;

  return (
    <View style={styles.navigationSection}>
      <TouchableOpacity
        style={styles.navArrow}
        onPress={() => onNavigation('previous')}
        activeOpacity={0.7}
      >
        <Icon name="chevronLeft" size={20} color={colors.text.primary} />
      </TouchableOpacity>

      <View style={styles.pageIndicators}>
        {Array.from({ length: totalPages }, (_, index) => (
          <TouchableOpacity
            key={index + 1}
            style={[
              styles.pageDot,
              currentPage === index + 1 && styles.pageDotActive
            ]}
            onPress={() => onPageChange(index + 1)}
            activeOpacity={0.7}
          />
        ))}
      </View>

      <TouchableOpacity
        style={styles.navArrow}
        onPress={() => onNavigation('next')}
        activeOpacity={0.7}
      >
        <Icon name="chevronRight" size={20} color={colors.text.primary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  navigationSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  navArrow: {
    width: 40,
    height: 40,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.sm,
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  pageIndicators: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.text.primary,
    marginHorizontal: spacing.xs,
  },
  pageDotActive: {
    backgroundColor: colors.text.primary,
  },
});

export default NavigationSection;
