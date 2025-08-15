import React from 'react';
import { View, ViewStyle } from 'react-native';
import { colors } from '../theme';

interface GradientViewProps {
  children: React.ReactNode;
  colors?: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  style?: ViewStyle;
  fallbackColor?: string;
}

const GradientView: React.FC<GradientViewProps> = ({
  children,
  colors: gradientColors = colors.gradients.primary,
  start = { x: 0, y: 0 },
  end = { x: 1, y: 1 },
  style = {},
  fallbackColor = colors.background.primary,
}) => {
  // Create a simple gradient effect using multiple colored layers
  const [color1, color2] = gradientColors;
  
  return (
    <View style={[{ flex: 1 }, style]}>
      {/* Base background with primary color */}
      <View 
        style={[
          {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: color1,
          }
        ]} 
      />
      
      {/* Top gradient overlay */}
      <View 
        style={[
          {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            backgroundColor: color2,
            opacity: 0.4,
          }
        ]} 
      />
      
      {/* Bottom gradient overlay */}
      <View 
        style={[
          {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '30%',
            backgroundColor: color1,
            opacity: 0.2,
          }
        ]} 
      />
      
      {/* Content */}
      <View style={{ flex: 1, zIndex: 1 }}>
        {children}
      </View>
    </View>
  );
};

export default GradientView;
