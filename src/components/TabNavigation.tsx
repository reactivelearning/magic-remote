import React, { useRef, useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import Icon from './Icon';
import { colors, spacing, borderRadius } from '../theme';
import { TabNavigationProps } from '../types';

interface TabItem {
  id: number;
  name: string;
  icon: string;
}

const TabNavigation: React.FC<TabNavigationProps> = ({
  currentTab,
  onTabChange,
}) => {
  const tabs: TabItem[] = [
    { id: 1, name: 'Trackpad', icon: 'trackpad' },
    { id: 2, name: 'Directional', icon: 'directional' },
    { id: 3, name: 'Numeric', icon: 'numeric' },
  ];

  // Animation values for tab indicators
  const tabAnimations = useRef(
    Array.from({ length: tabs.length }, () => new Animated.Value(0))
  ).current;

  // Animate tab when current tab changes
  useEffect(() => {
    tabAnimations.forEach((anim, index) => {
      const isActive = currentTab === index + 1;
      Animated.spring(anim, {
        toValue: isActive ? 1 : 0,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    });
  }, [currentTab]);

  const handleTabPress = (tabId: number) => {
    onTabChange(tabId);
  };

  return (
    <View style={styles.tabContainer}>
      {tabs.map((tab, index) => {
        const isActive = currentTab === tab.id;
        const scale = tabAnimations[index].interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.1],
        });
        const opacity = tabAnimations[index].interpolate({
          inputRange: [0, 1],
          outputRange: [0.7, 1],
        });

        return (
          <Animated.View
            key={tab.id}
            style={{
              transform: [{ scale }],
              opacity,
            }}
          >
            <TouchableOpacity
              style={[
                styles.tabButton,
                isActive && styles.tabButtonActive,
                index === tabs.length - 1 && styles.lastTabButton
              ]}
              onPress={() => handleTabPress(tab.id)}
              activeOpacity={0.7}
            >
              <View style={[
                styles.iconContainer,
                isActive && styles.iconContainerActive
              ]}>
                <Icon 
                  name={tab.icon} 
                  size={20} 
                  color={isActive ? colors.text.primary : colors.text.secondary} 
                />
              </View>
              {isActive && (
                <Animated.View 
                  style={[
                    styles.activeIndicator,
                    {
                      opacity: tabAnimations[index].interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, 1],
                      }),
                      transform: [{
                        scale: tabAnimations[index].interpolate({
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
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    backgroundColor: colors.background.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.md,
    elevation: 6,
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    overflow: 'hidden',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRightWidth: 1,
    borderRightColor: colors.border.secondary,
    position: 'relative',
  },
  tabButtonActive: {
    backgroundColor: colors.primary.violet,
  },
  lastTabButton: {
    borderRightWidth: 0,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderWidth: 1,
    borderColor: colors.border.secondary,
  },
  iconContainerActive: {
    backgroundColor: colors.primary.violet,
    borderColor: colors.primary.violet,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -3,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary.violet,
    shadowColor: colors.primary.violet,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 3,
  },
});

export default TabNavigation;
