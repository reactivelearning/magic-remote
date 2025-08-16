import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { useResponsive } from '../utils/useResponsive';
import { spacing, layout } from '../theme';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: 'none' | 'small' | 'medium' | 'large';
  maxWidth?: number;
  centerContent?: boolean;
}

const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  style,
  padding = 'medium',
  maxWidth,
  centerContent = false,
}) => {
  const responsive = useResponsive();

  const getPadding = () => {
    switch (padding) {
      case 'none':
        return 0;
      case 'small':
        return responsive.isTablet ? spacing.lg : spacing.md;
      case 'large':
        return responsive.isTablet ? spacing.xxl : spacing.xl;
      default:
        return responsive.isTablet ? spacing.xl : spacing.lg;
    }
  };

  const containerStyle: ViewStyle = {
    padding: getPadding(),
    maxWidth: maxWidth || (responsive.isTablet ? 800 : undefined),
    alignSelf: centerContent ? 'center' : 'stretch',
    width: '100%',
  };

  return (
    <View style={[styles.container, containerStyle, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default ResponsiveContainer;
