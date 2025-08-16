import React from 'react';
import { View, StyleSheet } from 'react-native';

interface CastIconProps {
  size?: number;
  color?: string;
  style?: any;
}

const CastIcon: React.FC<CastIconProps> = ({ 
  size = 24, 
  color = '#ffffff', 
  style = {} 
}) => {
  const scale = size / 24; // Base size is 24
  
  return (
    <View style={[{ width: size, height: size }, style]}>
      {/* TV Screen Rectangle */}
      <View style={[
        styles.tvScreen,
        {
          width: size * 0.9,
          height: size * 0.6,
          borderColor: color,
          borderWidth: 2 * scale,
          borderRadius: 2 * scale,
        }
      ]}>
        {/* TV Screen Inner */}
        <View style={[
          styles.tvScreenInner,
          {
            width: size * 0.8,
            height: size * 0.5,
            borderColor: color,
            borderWidth: 1 * scale,
            borderRadius: 1 * scale,
          }
        ]} />
      </View>
      
      {/* TV Stand */}
      <View style={[
        styles.tvStand,
        {
          width: size * 0.4,
          height: size * 0.15,
          backgroundColor: color,
          borderRadius: 1 * scale,
          marginTop: size * 0.05,
        }
      ]} />
    </View>
  );
};

const styles = StyleSheet.create({
  tvScreen: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tvScreenInner: {
    backgroundColor: 'transparent',
  },
  tvStand: {
    alignSelf: 'center',
  },
});

export default CastIcon;
