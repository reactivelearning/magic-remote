import React from 'react';
import { View, StyleSheet } from 'react-native';

interface MicIconProps {
  size?: number;
  color?: string;
  style?: any;
}

const MicIcon: React.FC<MicIconProps> = ({ 
  size = 24, 
  color = '#ffffff', 
  style = {} 
}) => {
  const scale = size / 24; // Base size is 24
  
  return (
    <View style={[{ width: size, height: size }, style]}>
      {/* Microphone Head (circular part) */}
      <View style={[
        styles.micHead,
        {
          width: size * 0.5,
          height: size * 0.5,
          backgroundColor: color,
          borderRadius: size * 0.25,
          top: size * 0.125,
        }
      ]} />
      
      {/* Microphone Stand (vertical part) */}
      <View style={[
        styles.micStand,
        {
          width: size * 0.08,
          height: size * 0.375,
          backgroundColor: color,
          borderRadius: size * 0.04,
          top: size * 0.5,
        }
      ]} />
      
      {/* Microphone Base (horizontal part) */}
      <View style={[
        styles.micBase,
        {
          width: size * 0.6,
          height: size * 0.08,
          backgroundColor: color,
          borderRadius: size * 0.04,
          top: size * 0.75,
        }
      ]} />
    </View>
  );
};

const styles = StyleSheet.create({
  micHead: {
    alignSelf: 'center',
    position: 'absolute',
  },
  micStand: {
    alignSelf: 'center',
    position: 'absolute',
  },
  micBase: {
    alignSelf: 'center',
    position: 'absolute',
  },
});

export default MicIcon;
