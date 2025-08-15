import React from 'react';
import { TouchableOpacity, Text, ViewStyle, TextStyle } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  colors?: string[];
  disabled?: boolean;
}

const GradientButton: React.FC<GradientButtonProps> = ({
  title,
  onPress,
  style = {},
  textStyle = {},
  colors: gradientColors = colors.gradients.primary,
  disabled = false,
}) => {
  const [color1, color2] = gradientColors;
  
  return (
    <TouchableOpacity
      style={[
        {
          position: 'relative',
          borderRadius: borderRadius.md,
          overflow: 'hidden',
          elevation: 5,
          shadowColor: colors.background.primary,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
        },
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      {/* Base background */}
      <View 
        style={[
          {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: disabled ? colors.background.tertiary : color1,
          }
        ]} 
      />
      
      {/* Gradient overlay */}
      <View 
        style={[
          {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: disabled ? colors.background.tertiary : color2,
            opacity: disabled ? 0.1 : 0.3,
          }
        ]} 
      />
      
      {/* Button content */}
      <Text
        style={[
          {
            fontSize: typography.fontSize.md,
            fontWeight: '600' as const,
            color: disabled ? colors.text.muted : colors.text.primary,
            textAlign: 'center',
            paddingVertical: spacing.md,
            paddingHorizontal: spacing.lg,
            letterSpacing: typography.letterSpacing.wide,
          },
          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default GradientButton;
