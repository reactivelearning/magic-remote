import { Dimensions, PixelRatio, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Device type detection
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const isHuawei = Platform.OS === 'android' && Platform.constants?.Brand === 'HUAWEI';

// Screen size categories
export const isSmallDevice = SCREEN_WIDTH < 375;
export const isMediumDevice = SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414;
export const isLargeDevice = SCREEN_WIDTH >= 414 && SCREEN_WIDTH < 768;
export const isTablet = SCREEN_WIDTH >= 768;

// Responsive scaling
const scale = SCREEN_WIDTH / 375; // Base width (iPhone X)
const verticalScaleSize = SCREEN_HEIGHT / 812; // Base height (iPhone X)

export const horizontalScale = (size: number) => {
  const newSize = size * scale;
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  }
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const verticalScale = (size: number) => {
  const newSize = size * verticalScaleSize;
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  }
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const moderateScale = (size: number, factor = 0.5) => {
  const newSize = size + (scale - 1) * factor;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Device-specific adjustments
export const getDeviceSpecificScale = (size: number) => {
  if (isTablet) {
    return moderateScale(size, 0.8);
  }
  if (isSmallDevice) {
    return moderateScale(size, 0.3);
  }
  if (isLargeDevice) {
    return moderateScale(size, 0.7);
  }
  return moderateScale(size, 0.5);
};

// Responsive spacing
export const responsiveSpacing = {
  xs: horizontalScale(4),
  sm: horizontalScale(8),
  md: horizontalScale(16),
  lg: horizontalScale(24),
  xl: horizontalScale(32),
  xxl: horizontalScale(48),
};

// Responsive font sizes
export const responsiveFontSize = {
  xs: moderateScale(10),
  sm: moderateScale(12),
  md: moderateScale(14),
  lg: moderateScale(16),
  xl: moderateScale(18),
  xxl: moderateScale(24),
  xxxl: moderateScale(32),
};

// Responsive button sizes
export const responsiveButtonSize = {
  small: {
    width: horizontalScale(40),
    height: horizontalScale(40),
  },
  medium: {
    width: horizontalScale(50),
    height: horizontalScale(50),
  },
  large: {
    width: horizontalScale(60),
    height: horizontalScale(60),
  },
};

// Screen dimensions
export const screenDimensions = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
  isLandscape: SCREEN_WIDTH > SCREEN_HEIGHT,
  isPortrait: SCREEN_HEIGHT > SCREEN_WIDTH,
};

// Safe area adjustments
export const getSafeAreaAdjustment = () => {
  if (isIOS) {
    return {
      top: 44,
      bottom: 34,
      left: 0,
      right: 0,
    };
  }
  if (isAndroid) {
    return {
      top: 24,
      bottom: 0,
      left: 0,
      right: 0,
    };
  }
  return {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  };
};
