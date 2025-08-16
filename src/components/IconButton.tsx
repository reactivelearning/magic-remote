import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { buttonStyles } from '../theme/sharedStyles';
import { colors } from '../theme';
import Icon from './Icon';

interface IconButtonProps {
  name: string;
  size?: number;
  color?: string;
  onPress: () => void;
  style?: ViewStyle;
  disabled?: boolean;
  variant?: 'default' | 'primary' | 'secondary';
}

const IconButton: React.FC<IconButtonProps> = ({
  name,
  size = 24,
  color,
  onPress,
  style,
  disabled = false,
  variant = 'default',
}) => {
  const getVariantStyle = () => {
    switch (variant) {
      case 'primary':
        return { backgroundColor: colors.primary.violet };
      case 'secondary':
        return { backgroundColor: colors.background.primary };
      default:
        return {};
    }
  };

  const buttonStyle = [
    buttonStyles.icon,
    getVariantStyle(),
    disabled && { opacity: 0.5 },
    style,
  ];

  const iconColor = color || (variant === 'primary' ? colors.text.primary : colors.text.primary);

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Icon name={name} size={size} color={iconColor} />
    </TouchableOpacity>
  );
};

export default IconButton;
