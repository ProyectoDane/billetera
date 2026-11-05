import { render, fireEvent } from '../../../../utils/test-utils';

import PracticeResult from '../index';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

const setup = (routeParams) =>
  render(PracticeResult, undefined, routeParams, undefined, { replace: jest.fn() });

describe('PracticeResult screen', () => {
  describe('Success outcome', () => {
    it('should render success title/subtitle for the default (pin) method', () => {
      const { getByText } = setup({ method: 'pin', outcome: 'success' });

      expect(getByText('¡LO LOGRASTE!')).toBeTruthy();
      expect(getByText('Ingresaste correctamente con tu pin.')).toBeTruthy();
    });

    it('should render success subtitle using the pattern method label', () => {
      const { getByText } = setup({ method: 'pattern', outcome: 'success' });

      expect(getByText('Ingresaste correctamente con tu patrón.')).toBeTruthy();
    });

    it('should show the "CAMBIAR EL <METHOD>" button for non-biometric methods', () => {
      const { getByText } = setup({ method: 'pin', outcome: 'success' });

      expect(getByText('CAMBIAR EL PIN')).toBeTruthy();
    });

    it('should hide the "CAMBIAR" button for biometric methods (fingerprint)', () => {
      const { queryByText } = setup({ method: 'fingerprint', outcome: 'success' });

      expect(queryByText(/CAMBIAR EL/)).toBeNull();
    });

    it('should hide the "CAMBIAR" button for biometric methods (face)', () => {
      const { queryByText } = setup({ method: 'face', outcome: 'success' });

      expect(queryByText(/CAMBIAR EL/)).toBeNull();
    });
  });

  describe('Locked outcome', () => {
    it('should render locked title/subtitle', () => {
      const { getByText } = setup({ method: 'pin', outcome: 'locked' });

      expect(getByText('PIN INCORRECTO')).toBeTruthy();
      expect(getByText('Alcanzaste el máximo de intentos. ¿Qué querés hacer?')).toBeTruthy();
    });
  });

  describe('Default params', () => {
    it('should default to method=pin, outcome=success when no params are given', () => {
      const { getByText } = setup();

      expect(getByText('¡LO LOGRASTE!')).toBeTruthy();
      expect(getByText('Ingresaste correctamente con tu pin.')).toBeTruthy();
    });
  });

  describe('Actions', () => {
    it('should replace with the PIN entry screen in verify mode on retry', () => {
      const { getByText, navigation } = setup({ method: 'pin', outcome: 'locked' });

      fireEvent.press(getByText('INTENTAR OTRA VEZ'));

      expect(navigation.replace).toHaveBeenCalledWith('PinEntry', { mode: 'verify' });
    });

    it('should replace with the PatternEntry screen in verify mode on retry when method is pattern', () => {
      const { getByText, navigation } = setup({ method: 'pattern', outcome: 'locked' });

      fireEvent.press(getByText('INTENTAR OTRA VEZ'));

      expect(navigation.replace).toHaveBeenCalledWith('PatternEntry', { mode: 'verify' });
    });

    it('should replace with the FingerprintLogin screen without params on retry for biometric methods', () => {
      const { getByText, navigation } = setup({ method: 'fingerprint', outcome: 'locked' });

      fireEvent.press(getByText('INTENTAR OTRA VEZ'));

      expect(navigation.replace).toHaveBeenCalledWith('FingerprintLogin', undefined);
    });

    it('should replace with the FaceIdLogin screen without params on retry for face method', () => {
      const { getByText, navigation } = setup({ method: 'face', outcome: 'locked' });

      fireEvent.press(getByText('INTENTAR OTRA VEZ'));

      expect(navigation.replace).toHaveBeenCalledWith('FaceIdLogin', undefined);
    });

    it('should replace with the entry screen in define mode on "CAMBIAR"', () => {
      const { getByText, navigation } = setup({ method: 'pin', outcome: 'success' });

      fireEvent.press(getByText('CAMBIAR EL PIN'));

      expect(navigation.replace).toHaveBeenCalledWith('PinEntry', { mode: 'define' });
    });

    it('should popToTop on "SALIR"', () => {
      const { getByText, navigation } = setup({ method: 'pin', outcome: 'success' });

      fireEvent.press(getByText('SALIR'));

      expect(navigation.popToTop).toHaveBeenCalled();
    });
  });
});
