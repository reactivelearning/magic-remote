import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { buttonStyles, textStyles } from '../theme/sharedStyles';
import { colors, spacing, borderRadius } from '../theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'icon';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  style,
  textStyle,
  icon,
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return { paddingHorizontal: spacing.md, paddingVertical: spacing.sm };
      case 'large':
        return { paddingHorizontal: spacing.xl, paddingVertical: spacing.lg };
      default:
        return { paddingHorizontal: spacing.lg, paddingVertical: spacing.md };
    }
  };

  const buttonStyle = [
    buttonStyles.base,
    buttonStyles[variant],
    getSizeStyles(),
    disabled && { opacity: 0.5 },
    style,
  ];

  const buttonTextStyle = [
    textStyles.primary,
    variant === 'primary' && { color: colors.text.primary },
    variant === 'secondary' && { color: colors.text.primary },
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      {icon && <>{icon}</>}
      {title && <Text style={buttonTextStyle}>{title}</Text>}
    </TouchableOpacity>
  );
};

export default Button;
