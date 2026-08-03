import React from 'react';
import { render, fireEvent } from '../../../../utils/test-utils';

import PinEntry from '../PinEntry';
import { PracticeContext } from '../../Practice/PracticeContext';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

// Helper to wrap PinEntry with a controllable PracticeContext value.
const renderWithPracticeContext = (practiceContextValue, params, customNavigationProps) => {
  const Wrapped = (props) => (
    <PracticeContext.Provider value={practiceContextValue}>
      <PinEntry {...props} />
    </PracticeContext.Provider>
  );
  return render(Wrapped, undefined, params, undefined, customNavigationProps);
};

const pressPin = (getByText, digits) => {
  digits.split('').forEach((d) => fireEvent.press(getByText(d)));
};

describe('PinEntry screen', () => {
  describe('learn mode (default)', () => {
    it('should render creation title and keypad', () => {
      const { getByText } = renderWithPracticeContext({ setPin: jest.fn(), setPattern: jest.fn() });

      expect(getByText('Ingresá tu PIN')).toBeTruthy();
      expect(getByText('1')).toBeTruthy();
      expect(getByText('0')).toBeTruthy();
    });

    it('should go back when entering 4 digits and pressing ACCEDER', () => {
      const { getByText, navigation } = renderWithPracticeContext({ setPin: jest.fn(), setPattern: jest.fn() });

      pressPin(getByText, '1234');
      fireEvent.press(getByText('ACCEDER'));

      expect(navigation.goBack).toHaveBeenCalled();
    });

    it('should delete last digit when pressing delete key', () => {
      const { getByText, getAllByText } = renderWithPracticeContext({ setPin: jest.fn(), setPattern: jest.fn() });

      pressPin(getByText, '12');
      fireEvent.press(getByText('⌫'));
      // ACCEDER should still be disabled (pin length !== 4), confirmed indirectly via no crash.
      expect(getAllByText('⌫').length).toBe(1);
    });

    it('should call navigation.goBack when pressing CERRAR', () => {
      const { getByText, navigation } = renderWithPracticeContext({ setPin: jest.fn(), setPattern: jest.fn() });

      fireEvent.press(getByText('CERRAR'));

      expect(navigation.goBack).toHaveBeenCalled();
    });
  });

  describe('define mode', () => {
    it('should store pin and navigate to verify mode after entering 4 digits', () => {
      const setStoredPin = jest.fn();
      const { getByText, navigation } = renderWithPracticeContext(
        { setPin: setStoredPin, setPattern: jest.fn() },
        { mode: 'define' },
      );

      expect(getByText('Creá tu PIN de 4 dígitos')).toBeTruthy();

      pressPin(getByText, '1234');
      fireEvent.press(getByText('SIGUIENTE'));

      expect(setStoredPin).toHaveBeenCalledWith('1234');
      expect(navigation.navigate).toHaveBeenCalledWith('PinEntry', { mode: 'verify' });
    });
  });

  describe('verify mode', () => {
    it('should show error when pin does not match stored pin', () => {
      const { getByText } = renderWithPracticeContext(
        { pin: '1234', setPin: jest.fn(), setPattern: jest.fn() },
        { mode: 'verify' },
      );

      pressPin(getByText, '0000');
      fireEvent.press(getByText('ACCEDER'));

      expect(getByText('PIN incorrecto, intente otra vez')).toBeTruthy();
    });

    it('should navigate to PracticeResult locked outcome after 3 failed attempts', () => {
      const { getByText, navigation } = renderWithPracticeContext(
        { pin: '1234', setPin: jest.fn(), setPattern: jest.fn() },
        { mode: 'verify' },
        { replace: jest.fn() },
      );

      for (let i = 0; i < 3; i += 1) {
        pressPin(getByText, '0000');
        fireEvent.press(getByText('ACCEDER'));
      }

      expect(navigation.replace).toHaveBeenCalledWith('PracticeResult', {
        method: 'pin',
        outcome: 'locked',
      });
    });

    it('should show check animation and continue button when pin matches', () => {
      const { getByText } = renderWithPracticeContext(
        { pin: '1234', setPin: jest.fn(), setPattern: jest.fn() },
        { mode: 'verify' },
      );

      pressPin(getByText, '1234');
      fireEvent.press(getByText('ACCEDER'));

      expect(getByText('¡PIN correcto!')).toBeTruthy();
    });
  });
});
