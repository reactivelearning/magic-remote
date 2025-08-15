import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from './Icon';
import { colors, spacing, borderRadius, typography } from '../theme';

interface NumericKeyboardProps {
  onNumberPress: (number: number) => void;
  onFunctionPress: (functionKey: string) => void;
}

const NumericKeyboard: React.FC<NumericKeyboardProps> = ({
  onNumberPress,
  onFunctionPress,
}) => {
  const numberKeys = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    ['*', 0, '#'],
  ];

  return (
    <View style={styles.numericSection}>
      <View style={styles.numericContainer}>
        {numberKeys.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.numericRow}>
            {row.map((key, colIndex) => (
              <TouchableOpacity
                key={`${rowIndex}-${colIndex}`}
                style={[
                  styles.numericButton,
                  typeof key === 'number' && styles.numberButton,
                  typeof key === 'string' && styles.functionButton,
                ]}
                onPress={() => {
                  if (typeof key === 'number') {
                    onNumberPress(key);
                  } else {
                    onFunctionPress(key);
                  }
                }}
                activeOpacity={0.7}
              >
                <Icon 
                  name={typeof key === 'number' ? `num${key}` : key === '*' ? 'star' : 'hash'} 
                  size={20} 
                  color={colors.text.primary} 
                />
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  numericSection: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
  },
  numericContainer: {
    flex: 1,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.primary,
  },
  numericRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  numericButton: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.xxxl,
    justifyContent: 'center',
    alignItems: 'center',
    margin: spacing.xs,
    elevation: 5,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: colors.border.secondary,
  },
  numberButton: {
    backgroundColor: colors.button.primary,
  },
  functionButton: {
    backgroundColor: colors.button.secondary,
  },
});

export default NumericKeyboard;
