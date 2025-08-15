import React, { useState, useRef, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
  Keyboard,
} from 'react-native';
import Icon from './Icon';
import { colors, spacing, borderRadius, typography } from '../theme';

interface PairingCodeModalProps {
  visible: boolean;
  deviceName: string;
  onClose: () => void;
  onPairingSuccess: (deviceName: string) => void;
  onPairingFailed: () => void;
}

const PairingCodeModal: React.FC<PairingCodeModalProps> = ({
  visible,
  deviceName,
  onClose,
  onPairingSuccess,
  onPairingFailed,
}) => {
  const [pairingCode, setPairingCode] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);

  console.log('PairingCodeModal props:', { visible, deviceName });

  useEffect(() => {
    console.log('PairingCodeModal useEffect - visible:', visible);
    if (visible) {
      setPairingCode('');
      setErrorMessage('');
      setIsConnecting(false);
      // Focus the input after a short delay
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [visible]);

  const handleConnect = async () => {
    if (pairingCode.length !== 6) {
      setErrorMessage('Please enter a valid 6-digit pairing code');
      return;
    }

    setIsConnecting(true);
    setErrorMessage('');

    // Simulate pairing process
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Simulate success (you can change this logic)
          if (pairingCode === '123456') {
            resolve(true);
          } else {
            reject(new Error('Invalid pairing code'));
          }
        }, 2000);
      });

      // Success
      onPairingSuccess(deviceName);
      onClose();
    } catch (error) {
      // Failed
      setErrorMessage('Invalid pairing code. Please try again.');
      setIsConnecting(false);
    }
  };

  const handlePairingCodeChange = (text: string) => {
    // Only allow numbers and limit to 6 digits
    const numericText = text.replace(/[^0-9]/g, '');
    if (numericText.length <= 6) {
      setPairingCode(numericText);
      setErrorMessage('');
      
      // Auto-connect when 6 digits are entered
      if (numericText.length === 6) {
        // Small delay to let the user see the complete code
        setTimeout(() => {
          handleConnect();
        }, 500);
      }
    }
  };

  const handleCancel = () => {
    if (isConnecting) {
      Alert.alert(
        'Cancel Pairing',
        'Are you sure you want to cancel the pairing process?',
        [
          { text: 'Continue Pairing', style: 'cancel' },
          { 
            text: 'Cancel', 
            style: 'destructive',
            onPress: () => {
              setIsConnecting(false);
              onPairingFailed();
              onClose();
            }
          },
        ]
      );
    } else {
      onClose();
    }
  };

  const generateRandomCode = () => {
    const randomCode = Math.floor(100000 + Math.random() * 900000).toString();
    setPairingCode(randomCode);
    setErrorMessage('');
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={handleCancel}
      statusBarTranslucent={true}
      presentationStyle="overFullScreen"
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Icon name="cast" size={24} color={colors.primary.violet} />
            </View>
            <Text style={styles.title}>Pairing with Device</Text>
          </View>

          {/* Device Info */}
          <View style={styles.deviceInfo}>
            <Text style={styles.deviceName}>{deviceName}</Text>
            <Text style={styles.instruction}>
              Enter the pairing code shown on your TV
            </Text>
          </View>

          {/* Pairing Code Input */}
          <View style={styles.inputContainer}>
            <TextInput
              ref={inputRef}
              style={[
                styles.codeInput,
                errorMessage ? styles.codeInputError : null,
                isInputFocused ? styles.codeInputFocused : null
              ]}
              value={pairingCode}
              onChangeText={handlePairingCodeChange}
              placeholder="000000"
              placeholderTextColor={colors.text.muted}
              keyboardType="numeric"
              maxLength={6}
              editable={!isConnecting}
              selectTextOnFocus
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
            />
            {errorMessage ? (
              <Text style={styles.errorText}>{errorMessage}</Text>
            ) : null}
          </View>

          {/* Quick Code Generator - Disabled for now */}
          {/* <TouchableOpacity
            style={styles.generateButton}
            onPress={generateRandomCode}
            disabled={isConnecting}
            activeOpacity={0.7}
          >
            <Icon name="settings" size={16} color={colors.text.secondary} />
            <Text style={styles.generateText}>Generate Test Code</Text>
          </TouchableOpacity> */}

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={handleCancel}
              disabled={isConnecting}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.button,
                styles.connectButton,
                (pairingCode.length !== 6 || isConnecting) && styles.connectButtonDisabled
              ]}
              onPress={handleConnect}
              disabled={pairingCode.length !== 6 || isConnecting}
              activeOpacity={0.7}
            >
              {isConnecting ? (
                <View style={styles.connectingContainer}>
                  <Text style={styles.connectButtonText}>Connecting...</Text>
                </View>
              ) : (
                <Text style={styles.connectButtonText}>Connect</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    zIndex: 9999,
  },
  modalContainer: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 400,
    elevation: 20,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    borderWidth: 2,
    borderColor: colors.border.primary,
    zIndex: 10000,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.secondary,
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: '700' as const,
    color: colors.text.primary,
    marginLeft: spacing.sm,
    letterSpacing: typography.letterSpacing.wide,
  },
  deviceInfo: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  deviceName: {
    fontSize: typography.fontSize.xl,
    fontWeight: '600' as const,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  instruction: {
    fontSize: typography.fontSize.md,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  inputContainer: {
    marginBottom: spacing.lg,
  },
  codeInput: {
    backgroundColor: colors.background.tertiary,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontSize: typography.fontSize.xl,
    fontWeight: '700' as const,
    color: colors.text.primary,
    textAlign: 'center',
    letterSpacing: typography.letterSpacing.wider,
    borderWidth: 2,
    borderColor: colors.border.secondary,
  },
  codeInputError: {
    borderColor: colors.status.error,
  },
  codeInputFocused: {
    borderColor: colors.primary.violet,
    borderWidth: 3,
    shadowColor: colors.primary.violet,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  errorText: {
    fontSize: typography.fontSize.sm,
    color: colors.status.error,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    marginBottom: spacing.lg,
  },
  generateText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginLeft: spacing.xs,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  button: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginHorizontal: spacing.xs,
  },
  cancelButton: {
    backgroundColor: colors.background.tertiary,
    borderWidth: 1,
    borderColor: colors.border.secondary,
  },
  cancelButtonText: {
    fontSize: typography.fontSize.md,
    fontWeight: '600' as const,
    color: colors.text.secondary,
  },
  connectButton: {
    backgroundColor: colors.primary.violet,
    elevation: 5,
    shadowColor: colors.background.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  connectButtonDisabled: {
    backgroundColor: colors.background.tertiary,
    elevation: 0,
    shadowOpacity: 0,
  },
  connectButtonText: {
    fontSize: typography.fontSize.md,
    fontWeight: '600' as const,
    color: colors.text.primary,
  },
  connectingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default PairingCodeModal;
