import React from 'react';
import {
  Modal as RNModal,
  View,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { modalStyles } from '../theme/sharedStyles';
import { colors, spacing } from '../theme';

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
  return (
    <RNModal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={modalStyles.overlay}
        onPress={onClose}
        activeOpacity={1}
      >
        <TouchableOpacity
          style={[modalStyles.bottomSheet, style]}
          onPress={() => {}} // Prevent closing when touching the content
          activeOpacity={1}
        >
          {showHandle && (
            <TouchableOpacity
              style={styles.handleContainer}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <View style={modalStyles.handle} />
            </TouchableOpacity>
          )}
          {children}
        </TouchableOpacity>
      </TouchableOpacity>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  handleContainer: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    marginBottom: spacing.lg,
  },
});

export default Modal;
