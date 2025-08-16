import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from './Icon';
import { colors, spacing, borderRadius, typography } from '../theme';

interface TrackpadSectionProps {
  onScrollUp: () => void;
  onScrollDown: () => void;
}

const TrackpadSection: React.FC<TrackpadSectionProps> = ({
  onScrollUp,
  onScrollDown,
}) => {
  // Create a more sophisticated grid pattern
  const generateGridDots = () => {
    const dots = [];
    const rows = 10;
    const cols = 10;
    
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        // Create different dot sizes for visual interest
        const isCorner = (row === 0 || row === rows - 1) && (col === 0 || col === cols - 1);
        const isEdge = row === 0 || row === rows - 1 || col === 0 || col === cols - 1;
        const isCenter = row >= 4 && row <= 7 && col >= 6 && col <= 9;
        
        let opacity = 0.3;
        
        if (isCorner) {
          opacity = 0.6;
        } else if (isEdge) {
          opacity = 0.4;
        } else if (isCenter) {
          opacity = 0.5;
        }
        
        dots.push({
          id: `${row}-${col}`,
          size: 10,
          opacity,
          row,
          col,
        });
      }
    }
    
    return dots;
  };

  const gridDots = generateGridDots();

  return (
    <View style={styles.trackpadSection}>
      <View style={styles.trackpad}>
        {/* Enhanced grid dots */}
        <View style={styles.trackpadGrid}>
          {gridDots.map((dot) => (
            <View
              key={dot.id}
              style={[
                styles.gridDot,
                {
                  width: dot.size,
                  height: dot.size,
                  borderRadius: dot.size / 2,
                  opacity: dot.opacity,
                },
              ]}
            />
          ))}
        </View>
        
        {/* Improved scrollbar */}
        <View style={styles.scrollbar}>
          <TouchableOpacity
            style={styles.scrollButton}
            onPress={onScrollUp}
            activeOpacity={0.7}
          >
            <Icon name="chevronUp" size={12} color={colors.text.primary} />
          </TouchableOpacity>
          <View style={styles.scrollTrack}>
            <View style={styles.scrollThumb} />
          </View>
          <TouchableOpacity
            style={styles.scrollButton}
            onPress={onScrollDown}
            activeOpacity={0.7}
          >
            <Icon name="chevronDown" size={12} color={colors.text.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  trackpadSection: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
  },
  trackpad: {
    flex: 1,
    backgroundColor: colors.background.quaternary,
    borderRadius: borderRadius.lg,
    flexDirection: 'row',
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
    // Add subtle gradient effect
    position: 'relative',
  },
  trackpadGrid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.xl,
    paddingHorizontal: spacing.xl + 10,
    paddingVertical: spacing.xl + 5,
  },
  gridDot: {
    backgroundColor: colors.text.muted,
    margin: 9,
    // Add subtle shadow for depth
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
  },
  scrollbar: {
    width: 35,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
  },
  scrollButton: {
    width: 24,
    height: 24,
    backgroundColor: colors.background.tertiary,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.secondary,
    // Add subtle shadow
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  scrollTrack: {
    width: 6,
    height: 80,
    backgroundColor: colors.background.tertiary,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: colors.border.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    // Add subtle shadow
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  scrollThumb: {
    width: 4,
    height: 20,
    backgroundColor: colors.text.primary,
    borderRadius: 2,
    opacity: 0.6,
  },
});

export default TrackpadSection;
