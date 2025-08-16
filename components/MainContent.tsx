import React from 'react';
import { View, StyleSheet } from 'react-native';
import TrackpadSection from './TrackpadSection';
import DirectionalController from './DirectionalController';
import NumericKeyboard from './NumericKeyboard';
import { colors } from '../theme';

interface MainContentProps {
  currentPage: number;
  onScrollUp: () => void;
  onScrollDown: () => void;
  onDirection: (direction: 'up' | 'down' | 'left' | 'right' | 'ok') => void;
  onNumberPress: (number: number) => void;
  onFunctionPress: (functionKey: string) => void;
}

const MainContent: React.FC<MainContentProps> = ({
  currentPage,
  onScrollUp,
  onScrollDown,
  onDirection,
  onNumberPress,
  onFunctionPress,
}) => {
  const renderContent = () => {
    switch (currentPage) {
      case 1:
        return (
          <DirectionalController
            onDirection={onDirection}
          />
        );
      case 2:
        return (
          <TrackpadSection
            onScrollUp={onScrollUp}
            onScrollDown={onScrollDown}
          />
        );
      case 3:
        return (
          <NumericKeyboard
            onNumberPress={onNumberPress}
            onFunctionPress={onFunctionPress}
          />
        );
      default:
        return (
          <TrackpadSection
            onScrollUp={onScrollUp}
            onScrollDown={onScrollDown}
          />
        );
    }
  };

  return (
    <View style={styles.mainContent}>
      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContent: {
    flex: 1,
    backgroundColor: colors.background.quaternary
  },
});

export default MainContent;
