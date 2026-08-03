import { render, fireEvent, waitFor, act } from '../../../../utils/test-utils';
import * as LocalAuthentication from 'expo-local-authentication';

import FingerprintEntry from '../FingerprintEntry';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

describe('FingerprintEntry screen', () => {
  afterEach(() => {
    jest.clearAllMocks();
    LocalAuthentication.hasHardwareAsync.mockResolvedValue(true);
    LocalAuthentication.isEnrolledAsync.mockResolvedValue(true);
    LocalAuthentication.authenticateAsync.mockResolvedValue({ success: true });
  });

  it('should render the title', () => {
    const { getByText } = render(FingerprintEntry);

    expect(getByText('Posicioná tu dedo en el sensor')).toBeTruthy();
  });

  it('should auto-authenticate and navigate back on success (hardware available)', async () => {
    const { navigation } = render(FingerprintEntry);

    await waitFor(() => expect(LocalAuthentication.authenticateAsync).toHaveBeenCalled());
    await waitFor(() => expect(navigation.goBack).toHaveBeenCalled(), { timeout: 3000 });
  });

  it('should show an error and REINTENTAR button when authentication fails', async () => {
    LocalAuthentication.authenticateAsync.mockResolvedValue({ success: false });
    const { getByText } = render(FingerprintEntry);

    await waitFor(() => expect(getByText('No se pudo autenticar la huella')).toBeTruthy());
    expect(getByText('REINTENTAR')).toBeTruthy();
  });

  it('should retry authentication when pressing REINTENTAR', async () => {
    LocalAuthentication.authenticateAsync.mockResolvedValueOnce({ success: false });
    const { getByText } = render(FingerprintEntry);

    await waitFor(() => expect(getByText('REINTENTAR')).toBeTruthy());

    LocalAuthentication.authenticateAsync.mockResolvedValueOnce({ success: true });
    fireEvent.press(getByText('REINTENTAR'));

    await waitFor(() =>
      expect(LocalAuthentication.authenticateAsync).toHaveBeenCalledTimes(2),
    );
  });

  it('should render sensor unavailable message when no hardware/enrollment', async () => {
    LocalAuthentication.hasHardwareAsync.mockResolvedValue(false);
    const { getByText } = render(FingerprintEntry);

    await waitFor(() => expect(getByText('Sensor no disponible. Enrolá una huella.')).toBeTruthy());
    expect(getByText('CANCELAR')).toBeTruthy();
  });

  it('should call navigation.goBack when pressing CANCELAR', async () => {
    LocalAuthentication.hasHardwareAsync.mockResolvedValue(false);
    const { getByText, navigation } = render(FingerprintEntry);

    await waitFor(() => expect(getByText('CANCELAR')).toBeTruthy());
    fireEvent.press(getByText('CANCELAR'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('should show "Error en el sensor" when authenticateAsync throws', async () => {
    LocalAuthentication.authenticateAsync.mockRejectedValue(new Error('boom'));
    const { getByText } = render(FingerprintEntry);

    await waitFor(() => expect(getByText('Error en el sensor')).toBeTruthy());
    expect(getByText('REINTENTAR')).toBeTruthy();
  });

  it('should treat hasHardwareAsync/isEnrolledAsync failures as sensor unavailable', async () => {
    LocalAuthentication.hasHardwareAsync.mockRejectedValue(new Error('boom'));
    const { getByText } = render(FingerprintEntry);

    await waitFor(() => expect(getByText('Sensor no disponible. Enrolá una huella.')).toBeTruthy());
  });

  it('should auto-succeed on a long sensor hold when hardware is unavailable', async () => {
    LocalAuthentication.hasHardwareAsync.mockResolvedValue(false);
    const { getByText, navigation, UNSAFE_root } = render(FingerprintEntry);

    await waitFor(() => expect(getByText('Sensor no disponible. Enrolá una huella.')).toBeTruthy());

    const sensor = UNSAFE_root.find((node) => !!(node.props && node.props.onPressIn));

    await act(async () => {
      sensor.props.onPressIn();
    });

    await waitFor(() => expect(getByText('Autenticado')).toBeTruthy(), { timeout: 2000 });
    await waitFor(() => expect(navigation.goBack).toHaveBeenCalled(), { timeout: 2000 });
  });

  it('should cancel the hold timer on early release without hardware', async () => {
    LocalAuthentication.hasHardwareAsync.mockResolvedValue(false);
    const { getByText, queryByText, UNSAFE_root } = render(FingerprintEntry);

    await waitFor(() => expect(getByText('Sensor no disponible. Enrolá una huella.')).toBeTruthy());

    const sensor = UNSAFE_root.find((node) => !!(node.props && node.props.onPressIn));

    await act(async () => {
      sensor.props.onPressIn();
      sensor.props.onPressOut();
    });

    expect(queryByText('Autenticado')).toBeNull();
  });
});
