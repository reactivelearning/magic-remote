import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, typography } from './index';

// Common button styles
export const buttonStyles = StyleSheet.create({
  base: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    elevation: 5,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  
  primary: {
    backgroundColor: colors.primary.violet,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  
  secondary: {
    backgroundColor: colors.background.primary,
    borderWidth: 1,
    borderColor: colors.border.secondary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  
  icon: {
    width: 40,
    height: 40,
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border.secondary,
  },
});

// Common modal styles
export const modalStyles = StyleSheet.create({
  overlay: {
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
});

// Common text styles
export const textStyles = StyleSheet.create({
  primary: {
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    fontWeight: '600' as const,
  },
  
  secondary: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.sm,
    fontWeight: '500' as const,
  },
  
  muted: {
    color: colors.text.muted,
    fontSize: typography.fontSize.sm,
    fontWeight: '400' as const,
  },
});

// Common container styles
export const containerStyles = StyleSheet.create({
  card: {
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border.secondary,
    padding: spacing.md,
  },
  
  section: {
    marginBottom: spacing.lg,
  },
});
