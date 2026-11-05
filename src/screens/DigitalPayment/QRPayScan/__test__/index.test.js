import { fireEvent, render } from '../../../../utils/test-utils';

import QRPayScan from '../index';
import { useCameraPermissions } from 'expo-camera';

// The library's own jest mock only exposes its exports under `default`,
// which breaks the named `SafeAreaView` import used across the app's
// screens. Provide a minimal, self-contained mock instead.
jest.mock('react-native-safe-area-context', () => {
  const { View } = require('react-native');
  return {
    SafeAreaView: View,
    SafeAreaProvider: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});

const setup = (params) => render(QRPayScan, undefined, params);

describe('QRPayScan screen', () => {
  afterEach(() => {
    useCameraPermissions.mockReset();
    useCameraPermissions.mockImplementation(() => [
      { granted: true },
      jest.fn().mockResolvedValue({ granted: true }),
    ]);
  });

  it('should render the camera view when permission is granted', () => {
    const { getByText, UNSAFE_getByProps } = setup({ flowType: 'fixed' });

    expect(getByText('APUNTÁ TU CÁMARA AL CÓDIGO QR')).toBeTruthy();
    expect(
      getByText('Cualquier código QR del comercio sirve para esta práctica.'),
    ).toBeTruthy();
    expect(UNSAFE_getByProps({ facing: 'back' })).toBeTruthy();
  });

  it('should navigate to QRPayMerchant when a barcode is scanned', () => {
    const { UNSAFE_getByProps, navigation } = setup({ flowType: 'fixed' });

    const camera = UNSAFE_getByProps({ facing: 'back' });
    fireEvent(camera, 'onBarcodeScanned', { data: 'anything' });

    expect(navigation.navigate).toHaveBeenCalledWith('QRPayMerchant', {
      flowType: 'fixed',
    });
  });

  it('should navigate to QRPayMerchant only once when scanned multiple times', () => {
    const { UNSAFE_getByProps, navigation } = setup({ flowType: 'manual' });
    navigation.navigate.mockClear();

    const camera = UNSAFE_getByProps({ facing: 'back' });
    fireEvent(camera, 'onBarcodeScanned', { data: 'first' });
    fireEvent(camera, 'onBarcodeScanned', { data: 'second' });

    expect(navigation.navigate).toHaveBeenCalledTimes(1);
    expect(navigation.navigate).toHaveBeenCalledWith('QRPayMerchant', {
      flowType: 'manual',
    });
  });

  it('should navigate to QRPayMerchant when tapping the simulate scan button', () => {
    const { getByText, navigation } = setup({ flowType: 'fixed' });

    fireEvent.press(getByText('SIMULAR ESCANEO'));

    expect(navigation.navigate).toHaveBeenCalledWith('QRPayMerchant', {
      flowType: 'fixed',
    });
  });

  it('should call navigation.goBack when the header back button is pressed', () => {
    const { getByText, navigation } = setup({ flowType: 'fixed' });

    fireEvent.press(getByText('‹'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('should show the undetermined permission fallback and allow requesting access', () => {
    const requestPermission = jest.fn().mockResolvedValue({ granted: false });
    useCameraPermissions.mockReturnValue([
      { granted: false, canAskAgain: true },
      requestPermission,
    ]);

    const { getByText } = setup({ flowType: 'fixed' });

    expect(
      getByText('Necesitamos permiso de cámara para escanear el código QR.'),
    ).toBeTruthy();
    expect(requestPermission).toHaveBeenCalled();

    fireEvent.press(getByText('ACTIVAR CÁMARA'));
    expect(requestPermission).toHaveBeenCalledTimes(2);
  });

  it('should show the unavailable camera fallback without a request button when permission cannot be asked again', () => {
    const requestPermission = jest.fn().mockResolvedValue({ granted: false });
    useCameraPermissions.mockReturnValue([
      { granted: false, canAskAgain: false },
      requestPermission,
    ]);

    const { getByText, queryByText } = setup({ flowType: 'fixed' });

    expect(
      getByText(
        'La cámara no está disponible en este dispositivo. Podés simular el escaneo para seguir practicando.',
      ),
    ).toBeTruthy();
    expect(queryByText('ACTIVAR CÁMARA')).toBeNull();
    expect(requestPermission).not.toHaveBeenCalled();
  });

  it('should still allow simulating a scan when the camera is unavailable', () => {
    useCameraPermissions.mockReturnValue([
      { granted: false, canAskAgain: false },
      jest.fn(),
    ]);

    const { getByText, navigation } = setup({ flowType: 'manual' });

    fireEvent.press(getByText('SIMULAR ESCANEO'));

    expect(navigation.navigate).toHaveBeenCalledWith('QRPayMerchant', {
      flowType: 'manual',
    });
  });
});
