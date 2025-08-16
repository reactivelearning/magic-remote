import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { useResponsive } from '../utils/useResponsive';
import { layout } from '../theme';

interface ResponsiveGridProps {
  children: React.ReactNode;
  style?: ViewStyle;
  spacing?: number;
  columns?: number;
}

const ResponsiveGrid: React.FC<ResponsiveGridProps> = ({
  children,
  style,
  spacing = 16,
  columns,
}) => {
  const responsive = useResponsive();

  const getColumns = () => {
    if (columns) return columns;
    if (responsive.isTablet) return 4;
    if (responsive.isLargeDevice) return 3;
    if (responsive.isSmallDevice) return 2;
    return 3;
  };

  const gridStyle: ViewStyle = {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing,
  };

  return (
    <View style={[styles.container, gridStyle, style]}>
      {React.Children.map(children, (child) => (
        <View style={[styles.item, { width: `${100 / getColumns() - 2}%` }]}>
          {child}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    marginBottom: 16,
  },
});

export default ResponsiveGrid;
