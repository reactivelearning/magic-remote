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
    // Power and controls
    power: '⏻',
    list: '☰',
    settings: '⚙',
    mute: '🔇',
    
    // Volume controls
    add: '+',
    remove: '−',
    
    // Navigation arrows
    chevronUp: '▲',
    chevronDown: '▼',
    chevronLeft: '◀',
    chevronRight: '▶',
    
    // Main controls
    arrowBack: '←',
    home: '🏠',
    apps: '⊞',
    tv: '🖥️',
    
    // Function controls
    up: '▲',
    down: '▼',
    left: '◀',
    right: '▶',
    ok: '●',
    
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
