import 'setimmediate';
import { Alert } from 'react-native';

jest.mock('react-native-worklets', () =>
  require('react-native-worklets/lib/module/mock'),
);
jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock'),
);

jest.mock('@expo/vector-icons', () => {
  const { View } = require('react-native');
  return {
    SimpleLineIcons: View,
    Ionicons: View,
    FontAwesome5: View,
    AntDesign: View,
  };
});

// Shared default mocks for native modules that most DigitalPayment screens
// touch (biometric auth, camera). Individual tests can still override
// specific methods with jest.spyOn / mockImplementationOnce.
jest.mock('expo-local-authentication', () => ({
  hasHardwareAsync: jest.fn().mockResolvedValue(true),
  isEnrolledAsync: jest.fn().mockResolvedValue(true),
  supportedAuthenticationTypesAsync: jest.fn().mockResolvedValue([1, 2]),
  authenticateAsync: jest.fn().mockResolvedValue({ success: true }),
  AuthenticationType: { FINGERPRINT: 1, FACIAL_RECOGNITION: 2 },
}));

jest.mock('expo-camera', () => {
  const { View } = require('react-native');
  return {
    CameraView: View,
    Camera: View,
    useCameraPermissions: jest.fn(() => [
      { granted: true },
      jest.fn().mockResolvedValue({ granted: true }),
    ]),
  };
});

jest.spyOn(Alert, 'alert');

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default
);
