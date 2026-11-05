import { fireEvent, render } from '../../../../utils/test-utils';

import QRPaySuccess from '../index';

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

const setup = (params) => render(QRPaySuccess, undefined, params);

describe('QRPaySuccess screen', () => {
  it('should render the success message with merchant name and single-payment amount', () => {
    const { getByText } = setup({
      merchant: 'KIOSCO DON JOSÉ',
      amount: 1500,
      paymentMethod: null,
      installments: 1,
      totalAmount: 1500,
    });

    expect(getByText('¡LO LOGRASTE!')).toBeTruthy();
    expect(getByText('Le pagaste correctamente a KIOSCO DON JOSÉ.')).toBeTruthy();
    expect(getByText('$1.500,00')).toBeTruthy();
    expect(getByText('MI BILLETERA')).toBeTruthy();
  });

  it('should show the total amount when paid in installments', () => {
    const { getByText } = setup({
      merchant: 'TIENDA XYZ',
      amount: 1000,
      paymentMethod: { id: 'account' },
      installments: 3,
      totalAmount: 3300,
    });

    expect(getByText('$3.300,00')).toBeTruthy();
    expect(getByText('CAJA DE AHORRO / DINERO EN CUENTA')).toBeTruthy();
  });

  it('should show the plain amount when there is only one installment', () => {
    const { getByText, queryByText } = setup({
      merchant: 'TIENDA XYZ',
      amount: 1000,
      paymentMethod: { title: 'TARJETA', brand: 'VISA' },
      installments: 1,
      totalAmount: 3300,
    });

    expect(getByText('$1.000,00')).toBeTruthy();
    expect(queryByText('$3.300,00')).toBeNull();
    expect(getByText('TARJETA VISA')).toBeTruthy();
  });

  it('should show $0,00 when no amount is provided', () => {
    const { getByText } = setup({ merchant: 'COMERCIO' });

    expect(getByText('$0,00')).toBeTruthy();
  });

  it('should not show the back button in the header', () => {
    const { queryByText } = setup({ merchant: 'COMERCIO' });

    expect(queryByText('‹')).toBeNull();
  });

  it('should navigate to QRPayFlowSelection when tapping "HACER OTRO PAGO"', () => {
    const { getByText, navigation } = setup({ merchant: 'COMERCIO' });

    fireEvent.press(getByText('HACER OTRO PAGO'));

    expect(navigation.navigate).toHaveBeenCalledWith('QRPayFlowSelection');
  });

  it('should return to the top of the stack when tapping "VOLVER AL INICIO"', () => {
    const { getByText, navigation } = setup({ merchant: 'COMERCIO' });

    fireEvent.press(getByText('VOLVER AL INICIO'));

    expect(navigation.popToTop).toHaveBeenCalled();
  });
});
