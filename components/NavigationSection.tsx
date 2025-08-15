import React, { useRef, useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import Icon from './Icon';
import { colors, spacing, borderRadius, typography } from '../theme';

interface NavigationSectionProps {
  currentPage: number;
  onPageChange: (page: number) => void;
  onNavigation: (direction: 'previous' | 'next') => void;
}

const NavigationSection: React.FC<NavigationSectionProps> = ({
  currentPage,
  onPageChange,
  onNavigation,
}) => {
  const totalPages = 3;
  
  // Animation values for chevron buttons
  const leftArrowScale = useRef(new Animated.Value(1)).current;
  const rightArrowScale = useRef(new Animated.Value(1)).current;
  const leftArrowColor = useRef(new Animated.Value(0)).current;
  const rightArrowColor = useRef(new Animated.Value(0)).current;

  // Animate page indicators
  const pageDotAnimations = useRef(
    Array.from({ length: totalPages }, () => new Animated.Value(0))
  ).current;

  // Animate page dot when current page changes
  useEffect(() => {
    pageDotAnimations.forEach((anim, index) => {
      const isActive = currentPage === index + 1;
      Animated.spring(anim, {
        toValue: isActive ? 1 : 0,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    });
  }, [currentPage]);

  // Button press animations
  const animateButtonPress = (scaleAnim: Animated.Value, colorAnim: Animated.Value, callback: () => void) => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 0.9,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(colorAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: false,
        }),
      ]),
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(colorAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: false,
        }),
      ]),
    ]).start(callback);
  };

  const handlePreviousPress = () => {
    animateButtonPress(leftArrowScale, leftArrowColor, () => onNavigation('previous'));
  };

  const handleNextPress = () => {
    animateButtonPress(rightArrowScale, rightArrowColor, () => onNavigation('next'));
  };

  return (
    <View style={styles.navigationSection}>
      {/* Previous Arrow */}
      <Animated.View style={{ transform: [{ scale: leftArrowScale }] }}>
        <TouchableOpacity
          style={styles.navArrow}
          onPress={handlePreviousPress}
          activeOpacity={1}
        >
          <Animated.View style={[
            styles.arrowContainer,
            {
              backgroundColor: leftArrowColor.interpolate({
                inputRange: [0, 1],
                outputRange: [colors.background.tertiary, colors.primary.violet],
              }),
              borderColor: leftArrowColor.interpolate({
                inputRange: [0, 1],
                outputRange: [colors.border.secondary, colors.primary.violet],
              }),
            }
          ]}>
            <Icon name="chevronLeft" size={16} color={colors.text.primary} />
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>

      {/* Page Indicators */}
      <View style={styles.pageIndicators}>
        {Array.from({ length: totalPages }, (_, index) => {
          const isActive = currentPage === index + 1;
          const scale = pageDotAnimations[index].interpolate({
            inputRange: [0, 1],
            outputRange: [0.8, 1.2],
          });
          const opacity = pageDotAnimations[index].interpolate({
            inputRange: [0, 1],
            outputRange: [0.6, 1],
          });

          return (
            <Animated.View
              key={index + 1}
              style={{
                transform: [{ scale }],
                opacity,
              }}
            >
              <TouchableOpacity
                style={[
                  isActive ? styles.pageLine : styles.pageDot,
                  isActive && styles.pageLineActive
                ]}
                onPress={() => onPageChange(index + 1)}
                activeOpacity={0.7}
              >
                {isActive && (
                  <Animated.View 
                    style={[
                      styles.activeLineGlow,
                      {
                        opacity: pageDotAnimations[index].interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, 0.3],
                        }),
                        transform: [{
                          scale: pageDotAnimations[index].interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.5, 1],
                          })
                        }],
                      }
                    ]} 
                  />
                )}
              </TouchableOpacity>
            </Animated.View>
          );
        })}
      </View>

      {/* Next Arrow */}
      <Animated.View style={{ transform: [{ scale: rightArrowScale }] }}>
        <TouchableOpacity
          style={styles.navArrow}
          onPress={handleNextPress}
          activeOpacity={1}
        >
          <Animated.View style={[
            styles.arrowContainer,
            {
              backgroundColor: rightArrowColor.interpolate({
                inputRange: [0, 1],
                outputRange: [colors.background.tertiary, colors.primary.violet],
              }),
              borderColor: rightArrowColor.interpolate({
                inputRange: [0, 1],
                outputRange: [colors.border.secondary, colors.primary.violet],
              }),
            }
          ]}>
            <Icon name="chevronRight" size={16} color={colors.text.primary} />
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  navigationSection: {
    backgroundColor: colors.background.quaternary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  navArrow: {
    width: 44,
    height: 44,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.md,
    // Enhanced 3D effect
    elevation: 12,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    // Sharp gradient-like borders
    borderWidth: 2,
    borderColor: colors.border.primary,
    borderTopWidth: 1,
    borderTopColor: colors.border.secondary,
    borderLeftWidth: 1,
    borderLeftColor: colors.border.secondary,
    borderRightWidth: 3,
    borderRightColor: colors.background.primary,
    borderBottomWidth: 3,
    borderBottomColor: colors.background.primary,
    // Transform for sharp appearance
    transform: [{ rotateX: '1deg' }, { rotateY: '0.5deg' }],
  },
  arrowContainer: {
    width: 32,
    height: 32,
    backgroundColor: colors.background.tertiary,
    borderRadius: borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    // Inner shadow effect
    borderWidth: 1,
    borderColor: colors.border.secondary,
    // Subtle gradient effect
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  pageIndicators: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    // Enhanced styling
    elevation: 8,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: colors.border.primary,
  },
  pageDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.text.muted,
    marginHorizontal: spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  pageLine: {
    width: 20,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.primary.violet,
    marginHorizontal: spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    // Enhanced active state
    elevation: 4,
    shadowColor: colors.primary.violet,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
  },
  pageLineActive: {
    backgroundColor: colors.primary.violet,
    // Enhanced active state
    elevation: 4,
    shadowColor: colors.primary.violet,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
  },
  activeLineGlow: {
    position: 'absolute',
    width: 24,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary.violet,
    opacity: 0.3,
    // Glow effect
    shadowColor: colors.primary.violet,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
});

export default NavigationSection;
