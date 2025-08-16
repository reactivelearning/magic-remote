import React, { useEffect, useRef } from 'react';
import {
  Modal as RNModal,
  View,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Animated,
  Dimensions,
} from 'react-native';
import { modalStyles } from '../theme/sharedStyles';
import { colors, spacing } from '../theme';

const { height: screenHeight } = Dimensions.get('window');

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  style?: ViewStyle;
  showHandle?: boolean;
}

const Modal: React.FC<ModalProps> = ({
  visible,
  onClose,
  children,
  style,
  showHandle = true,
}) => {
  const slideAnim = useRef(new Animated.Value(screenHeight)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    if (visible) {
      // Animate in
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 100,
          friction: 8,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 100,
          friction: 8,
        }),
      ]).start();
    } else {
      // Animate out
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: screenHeight,
          useNativeDriver: true,
          tension: 100,
          friction: 8,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 0.8,
          useNativeDriver: true,
          tension: 100,
          friction: 8,
        }),
      ]).start();
    }
  }, [visible, slideAnim, fadeAnim, scaleAnim]);

  return (
    <RNModal
      visible={visible}
      transparent={true}
      onRequestClose={onClose}
      animationType="none"
    >
      <Animated.View
        style={[
          modalStyles.overlay,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.overlayTouchable}
          onPress={onClose}
          activeOpacity={1}
        >
          <Animated.View
            style={[
              modalStyles.bottomSheet,
              style,
              {
                transform: [
                  { translateY: slideAnim },
                  { scale: scaleAnim },
                ],
              },
            ]}
          >
            <TouchableOpacity
              style={styles.contentTouchable}
              onPress={() => {}} // Prevent closing when touching the content
              activeOpacity={1}
            >
              {showHandle && (
                <TouchableOpacity
                  style={styles.handleContainer}
                  onPress={onClose}
                  activeOpacity={0.7}
                >
                  <View style={[modalStyles.handle, styles.interactiveHandle]} />
                </TouchableOpacity>
              )}
              {children}
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  handleContainer: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    marginBottom: spacing.lg,
  },
  overlayTouchable: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  contentTouchable: {
    flex: 1,
  },
  interactiveHandle: {
    backgroundColor: colors.text.muted,
    width: 40,
    height: 4,
    borderRadius: 2,
  },
});

export default Modal;
