// App-related types
export interface App {
  id: string;
  name: string;
  icon: string;
  imagePath?: any;
  packageName?: string;
  command?: string;
}

export interface AppsModalProps {
  visible: boolean;
  onClose: () => void;
}

// Device-related types
export interface TVDevice {
  id: string;
  name: string;
  manufacturer: string;
  model: string;
  ipAddress: string;
  isConnected: boolean;
}

export interface DeviceScannerProps {
  visible: boolean;
  onClose: () => void;
  onDeviceSelect: (device: TVDevice) => void;
}

// Remote control types
export interface RemoteAction {
  action: string;
  value?: string;
}

export interface RemoteCommand {
  type: 'POWER' | 'VOLUME_UP' | 'VOLUME_DOWN' | 'CHANNEL_UP' | 'CHANNEL_DOWN' | 'MUTE' | 'LAUNCH_APP';
  action: string;
  value?: string;
  device?: string;
}

// Navigation types
export interface NavigationSectionProps {
  currentPage: number;
  onPageChange: (page: number) => void;
}

// Trackpad types
export interface TrackpadSectionProps {
  currentPage: number;
}

// Directional controller types
export interface DirectionalControllerProps {
  onDirectionPress: (direction: 'up' | 'down' | 'left' | 'right' | 'ok') => void;
}

// Numeric keyboard types
export interface NumericKeyboardProps {
  onNumberPress: (number: string) => void;
}

// Main content types
export interface MainContentProps {
  currentPage: number;
  onRemoteAction: (action: RemoteAction) => void;
}

// Floating connect button types
export interface FloatingConnectButtonProps {
  onPress: () => void;
}

// Connect device popup types
export interface ConnectDevicePopupProps {
  visible: boolean;
  onClose: () => void;
  onConnect: () => void;
}

// Pairing code modal types
export interface PairingCodeModalProps {
  visible: boolean;
  onClose: () => void;
  onConnect: (code: string) => void;
  deviceName?: string;
  manufacturer?: string;
}
