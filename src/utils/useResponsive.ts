import { useState, useEffect } from 'react';
import { Dimensions, Platform } from 'react-native';
import { 
  isIOS, 
  isAndroid, 
  isHuawei, 
  isSmallDevice, 
  isMediumDevice, 
  isLargeDevice, 
  isTablet,
  screenDimensions 
} from './responsive';

export const useResponsive = () => {
  const [dimensions, setDimensions] = useState(screenDimensions);
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>(
    screenDimensions.isPortrait ? 'portrait' : 'landscape'
  );

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions({
        width: window.width,
        height: window.height,
        isLandscape: window.width > window.height,
        isPortrait: window.height > window.width,
      });
      
      setOrientation(window.width > window.height ? 'landscape' : 'portrait');
    });

    return () => subscription?.remove();
  }, []);

  return {
    // Device info
    isIOS,
    isAndroid,
    isHuawei,
    
    // Screen size
    isSmallDevice,
    isMediumDevice,
    isLargeDevice,
    isTablet,
    
    // Dimensions
    width: dimensions.width,
    height: dimensions.height,
    isLandscape: dimensions.isLandscape,
    isPortrait: dimensions.isPortrait,
    orientation,
    
    // Platform-specific adjustments
    platform: Platform.OS,
    isTabletOrLarge: isTablet || isLargeDevice,
    isSmallOrMedium: isSmallDevice || isMediumDevice,
  };
};
