import { responsiveSpacing, responsiveFontSize, responsiveButtonSize, isTablet, isSmallDevice } from '../utils/responsive';
import { colors } from './colors';

// Responsive spacing
export const spacing = {
  xs: responsiveSpacing.xs,
  sm: responsiveSpacing.sm,
  md: responsiveSpacing.md,
  lg: responsiveSpacing.lg,
  xl: responsiveSpacing.xl,
  xxl: responsiveSpacing.xxl,
};

// Responsive typography
export const typography = {
  fontSize: {
    xs: responsiveFontSize.xs,
    sm: responsiveFontSize.sm,
    md: responsiveFontSize.md,
    lg: responsiveFontSize.lg,
    xl: responsiveFontSize.xl,
    xxl: responsiveFontSize.xxl,
    xxxl: responsiveFontSize.xxxl,
  },
  fontWeight: {
    light: '300' as const,
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

// Responsive border radius
export const borderRadius = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  xxxl: 32,
  full: 9999,
};

// Responsive button sizes
export const buttonSizes = {
  small: {
    ...responsiveButtonSize.small,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: typography.fontSize.sm,
  },
  medium: {
    ...responsiveButtonSize.medium,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontSize: typography.fontSize.md,
  },
  large: {
    ...responsiveButtonSize.large,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    fontSize: typography.fontSize.lg,
  },
};

// Responsive layout adjustments
export const layout = {
  // Container padding based on device size
  containerPadding: isTablet ? spacing.xl : spacing.lg,
  
  // Section spacing based on device size
  sectionSpacing: isTablet ? spacing.xxl : spacing.xl,
  
  // Button spacing based on device size
  buttonSpacing: isSmallDevice ? spacing.sm : spacing.md,
  
  // Modal padding based on device size
  modalPadding: isTablet ? spacing.xxl : spacing.xl,
  
  // Grid columns based on device size
  gridColumns: isTablet ? 4 : isSmallDevice ? 2 : 3,
  
  // Card dimensions based on device size
  cardDimensions: {
    width: isTablet ? '48%' : '100%',
    height: isTablet ? 120 : 100,
  },
};

// Responsive shadows
export const shadows = {
  small: {
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

export default {
  spacing,
  typography,
  borderRadius,
  buttonSizes,
  layout,
  shadows,
};
