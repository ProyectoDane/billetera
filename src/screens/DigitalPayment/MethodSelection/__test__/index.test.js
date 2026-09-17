import { render, fireEvent, waitFor } from '../../../../utils/test-utils';

import MethodSelection from '../index';
import * as LocalAuthentication from 'expo-local-authentication';
import { alertNotification } from '../../../../utils/functions/alertNotification';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

jest.mock('../../../../utils/functions/alertNotification', () => ({
  alertNotification: jest.fn(),
}));

describe('MethodSelection screen', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render the 4 methods', () => {
    const { getByText } = render(MethodSelection);

    expect(getByText('PIN')).toBeTruthy();
    expect(getByText('PATRÓN')).toBeTruthy();
    expect(getByText('HUELLA')).toBeTruthy();
    expect(getByText('ROSTRO')).toBeTruthy();
  });

  describe('non practice mode', () => {
    it('should navigate to MethodInfo with selectedMethod on press', () => {
      const { getByText, navigation } = render(MethodSelection);

      fireEvent.press(getByText('PIN'));

      expect(navigation.navigate).toHaveBeenCalledWith('MethodInfo', { selectedMethod: 'pin' });
    });
  });

  describe('practice mode', () => {
    it('should navigate to PinEntry with mode define when selecting PIN', () => {
      const { getByText, navigation } = render(
        MethodSelection,
        undefined,
        { practiceMode: true },
      );

      fireEvent.press(getByText('PIN'));

      expect(navigation.navigate).toHaveBeenCalledWith('PinEntry', { mode: 'define' });
    });

    it('should navigate to PatternEntry with mode define when selecting PATRÓN', () => {
      const { getByText, navigation } = render(
        MethodSelection,
        undefined,
        { practiceMode: true },
      );

      fireEvent.press(getByText('PATRÓN'));

      expect(navigation.navigate).toHaveBeenCalledWith('PatternEntry', { mode: 'define' });
    });

    it('should navigate to FingerprintLogin when hardware and enrollment are available', async () => {
      LocalAuthentication.hasHardwareAsync.mockResolvedValue(true);
      LocalAuthentication.isEnrolledAsync.mockResolvedValue(true);
      const { getByText, navigation } = render(
        MethodSelection,
        undefined,
        { practiceMode: true },
      );

      fireEvent.press(getByText('HUELLA'));

      await waitFor(() => expect(navigation.navigate).toHaveBeenCalledWith('FingerprintLogin'));
    });

    it('should show a toast when fingerprint hardware is not available', async () => {
      LocalAuthentication.hasHardwareAsync.mockResolvedValue(false);
      const { getByText, navigation } = render(
        MethodSelection,
        undefined,
        { practiceMode: true },
      );

      fireEvent.press(getByText('HUELLA'));

      await waitFor(() =>
        expect(alertNotification).toHaveBeenCalledWith(
          'Necesitas un dispositivo con lector de huella digital para poder acceder',
          'warning',
        ),
      );
      expect(navigation.navigate).not.toHaveBeenCalledWith('FingerprintLogin');
    });

    it('should navigate to FaceIdLogin when facial recognition is available', async () => {
      LocalAuthentication.hasHardwareAsync.mockResolvedValue(true);
      LocalAuthentication.isEnrolledAsync.mockResolvedValue(true);
      LocalAuthentication.supportedAuthenticationTypesAsync.mockResolvedValue([
        LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION,
      ]);
      const { getByText, navigation } = render(
        MethodSelection,
        undefined,
        { practiceMode: true },
      );

      fireEvent.press(getByText('ROSTRO'));

      await waitFor(() => expect(navigation.navigate).toHaveBeenCalledWith('FaceIdLogin'));
    });

    it('should show a toast when facial recognition is not available', async () => {
      LocalAuthentication.hasHardwareAsync.mockResolvedValue(true);
      LocalAuthentication.isEnrolledAsync.mockResolvedValue(true);
      LocalAuthentication.supportedAuthenticationTypesAsync.mockResolvedValue([]);
      const { getByText, navigation } = render(
        MethodSelection,
        undefined,
        { practiceMode: true },
      );

      fireEvent.press(getByText('ROSTRO'));

      await waitFor(() =>
        expect(alertNotification).toHaveBeenCalledWith(
          'Necesitas un dispositivo con reconocimiento facial para poder acceder',
          'warning',
        ),
      );
      expect(navigation.navigate).not.toHaveBeenCalledWith('FaceIdLogin');
    });
  });
});
