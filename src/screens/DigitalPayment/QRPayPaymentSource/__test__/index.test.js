import { render, fireEvent } from '../../../../utils/test-utils';

import QRPayPaymentSource from '../index';
import { navigation as navigationMock } from '../../../../utils/mockNavigation/mocks';
import { DEFAULT_PAYMENT_SETTINGS } from '../../../../dataAccess/PaymentSimulationSettings';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

const baseSettings = {
  ...DEFAULT_PAYMENT_SETTINGS,
  loanEnabled: true,
  visaEnabled: true,
  visaLast3: '123',
};

const setup = (params) => render(QRPayPaymentSource, undefined, params);

describe('QRPayPaymentSource screen', () => {
  afterEach(() => {
    navigationMock.navigate.mockClear();
  });

  it('should render the amount and the default "CAJA DE AHORRO" option', () => {
    const { getByText } = setup({
      merchant: 'Supermercado Ramón',
      amount: 5000,
      settings: baseSettings,
    });

    expect(getByText('MONTO A PAGAR')).toBeTruthy();
    expect(getByText('CÓMO QUERÉS PAGAR')).toBeTruthy();
    expect(getByText('CAJA DE AHORRO')).toBeTruthy();
  });

  it('should fall back to DEFAULT_PAYMENT_SETTINGS.accountBalance when no settings are provided', () => {
    const { getByText } = setup({
      merchant: 'Supermercado Ramón',
      amount: 5000,
    });

    expect(getByText('CAJA DE AHORRO')).toBeTruthy();
  });

  it('should navigate to QRPayConfirmation with the selected payment method when continuing', () => {
    const { getByText, navigation } = setup({
      merchant: 'Supermercado Ramón',
      amount: 5000,
      settings: baseSettings,
    });

    fireEvent.press(getByText('SIGUIENTE'));

    expect(navigation.navigate).toHaveBeenCalledWith(
      'QRPayConfirmation',
      expect.objectContaining({
        merchant: 'Supermercado Ramón',
        amount: 5000,
        paymentMethod: expect.objectContaining({ id: 'account' }),
        installments: 1,
      }),
    );
  });

  it('should disable continuing when the account balance is insufficient', () => {
    const { getByText, queryByText, navigation } = setup({
      merchant: 'Supermercado Ramón',
      amount: 999999,
      settings: baseSettings,
    });

    expect(queryByText('Saldo insuficiente')).toBeTruthy();

    fireEvent.press(getByText('SIGUIENTE'));

    expect(navigation.navigate).not.toHaveBeenCalledWith(
      'QRPayConfirmation',
      expect.anything(),
    );
  });
});
