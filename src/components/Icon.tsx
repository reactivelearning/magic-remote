import React from 'react';
import { Text } from 'react-native';
import CastIcon from './CastIcon';
import MicIcon from './MicIcon';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: any;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, color = '#ffffff', style = {} }) => {
  // Special case for cast icon - use custom SVG component
  if (name === 'cast') {
    return <CastIcon size={size} color={color} style={style} />;
  }

  // Special case for mic icon - use custom SVG component
  if (name === 'mic') {
    return <MicIcon size={size} color={color} style={style} />;
  }

  const iconMap: { [key: string]: string } = {
    // Power - using a more realistic power symbol
    power: '⏻',
    
    // List - using a more realistic menu/list symbol
    list: '☰',
    
    // Volume controls - using simple + and - symbols
    add: '+',
    remove: '−',
    
    // Function buttons - using more realistic symbols
    settings: '⚙',
    mute: '🔇',
    
    // Navigation arrows - using simple arrow symbols
    chevronUp: '▲',
    chevronDown: '▼',
    chevronLeft: '◀',
    chevronRight: '▶',
    
    // Bottom controls
    arrowBack: '←',
    home: '🏠',
    apps: '⊞',
    tv: '🖥️',
    
    // Directional controls
    up: '▲',
    down: '▼',
    left: '◀',
    right: '▶',
    ok: '●',
    
    // Numeric keys
    num0: '0',
    num1: '1',
    num2: '2',
    num3: '3',
    num4: '4',
    num5: '5',
    num6: '6',
    num7: '7',
    num8: '8',
    num9: '9',
    
    // Function keys
    star: '*',
    hash: '#',
    
    // Help icon
    help: '?',
    
    // Tab navigation icons
    trackpad: '⬚',
    directional: '⬟',
    numeric: '⌨',
  };

  return (
    <Text style={[{ fontSize: size, color }, style]}>
      {iconMap[name] || '?'}
    </Text>
  );
};

export default Icon;
