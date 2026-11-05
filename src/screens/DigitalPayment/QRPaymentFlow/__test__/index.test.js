import { fireEvent, render } from '../../../../utils/test-utils';

import QRPaymentFlow from '../index';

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

const setup = () => render(QRPaymentFlow);

describe('QRPaymentFlow screen', () => {
  // StepperLine drives real `Animated.timing`/`Animated.spring` calls on
  // step change; fake timers (set once for the whole suite) keep those
  // from firing after the jest environment has torn down.
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it('should render step 1 instructions with the header title', () => {
    const { getByText } = setup();

    expect(getByText('PAGAR CON QR')).toBeTruthy();
    expect(getByText('TOCÁ BOTÓN QR.\nAPUNTÁ TU CELULAR AL QR.')).toBeTruthy();
    expect(getByText('CONTINUAR')).toBeTruthy();
  });

  it('should advance through all three steps and show FINALIZAR on the last one', () => {
    const { getByText, queryByText } = setup();

    fireEvent.press(getByText('CONTINUAR'));
    expect(getByText('REVISÁ O ESCRIBÍ EL PRECIO.')).toBeTruthy();

    fireEvent.press(getByText('CONTINUAR'));
    expect(getByText('ELEGÍ CÓMO PAGAR.\nAPRETÁ EL BOTÓN CONFIRMAR.')).toBeTruthy();
    expect(getByText('FINALIZAR')).toBeTruthy();
    expect(queryByText('CONTINUAR')).toBeNull();
  });

  it('should navigate to DigitalPayment when finishing the flow', () => {
    const { getByText, navigation } = setup();

    fireEvent.press(getByText('CONTINUAR')); // step 2
    fireEvent.press(getByText('CONTINUAR')); // step 3
    fireEvent.press(getByText('FINALIZAR'));

    expect(navigation.navigate).toHaveBeenCalledWith('DigitalPayment');
  });

  it('should go back a step when pressing VOLVER AL PASO ANTERIOR', () => {
    const { getByText, queryByText } = setup();

    fireEvent.press(getByText('CONTINUAR')); // step 2
    expect(getByText('REVISÁ O ESCRIBÍ EL PRECIO.')).toBeTruthy();

    fireEvent.press(getByText('VOLVER AL PASO ANTERIOR'));

    expect(getByText('TOCÁ BOTÓN QR.\nAPUNTÁ TU CELULAR AL QR.')).toBeTruthy();
    expect(queryByText('REVISÁ O ESCRIBÍ EL PRECIO.')).toBeNull();
  });

  it('should call navigation.goBack when the header back button is pressed on the first step', () => {
    const { getByText, navigation } = setup();

    fireEvent.press(getByText('‹'));

    expect(navigation.goBack).toHaveBeenCalled();
  });
});
