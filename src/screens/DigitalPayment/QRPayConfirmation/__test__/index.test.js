import { render, fireEvent } from '../../../../utils/test-utils';

import QRPayConfirmation from '../index';
import { formatNum } from '../../../../utils/functions/formatNum';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

const baseParams = {
  merchant: 'Supermercado Ramón',
  amount: 5000,
};

const setup = (params, customNavigationProps) =>
  render(QRPayConfirmation, undefined, params, undefined, customNavigationProps);

describe('QRPayConfirmation screen', () => {
  it('should render gracefully when route.params is not provided', () => {
    const { getByText } = setup(undefined);

    expect(getByText(formatNum(0))).toBeTruthy();
    expect(getByText('MI BILLETERA')).toBeTruthy();
  });

  it('should render merchant name and amount', () => {
    const { getByText } = setup(baseParams);

    expect(getByText('Supermercado Ramón')).toBeTruthy();
    expect(getByText(formatNum(5000))).toBeTruthy();
  });

  it('should show "MI BILLETERA" as payment method label when no paymentMethod was given', () => {
    const { getByText } = setup(baseParams);

    expect(getByText('MI BILLETERA')).toBeTruthy();
  });

  it('should show the account payment method label', () => {
    const { getByText } = setup({
      ...baseParams,
      paymentMethod: { id: 'account' },
    });

    expect(getByText('CAJA DE AHORRO / DINERO EN CUENTA')).toBeTruthy();
  });

  it('should show a card payment method label with brand', () => {
    const { getByText } = setup({
      ...baseParams,
      paymentMethod: { id: 'visa', title: 'TARJETA DE CRÉDITO', brand: 'VISA' },
    });

    expect(getByText('TARJETA DE CRÉDITO VISA')).toBeTruthy();
  });

  it('should not show installments section when installments is 1 or missing', () => {
    const { queryByText } = setup(baseParams);

    expect(queryByText('CUOTAS')).toBeNull();
    expect(queryByText('TOTAL A PAGAR')).toBeNull();
  });

  it('should show installments details when installments > 1', () => {
    const { getByText } = setup({
      ...baseParams,
      installments: 3,
      totalAmount: 5500,
      installmentAmount: 1833.33,
    });

    expect(getByText('CUOTAS')).toBeTruthy();
    expect(getByText(`3 pagos de ${formatNum(1833.33)}`)).toBeTruthy();
    expect(getByText('TOTAL A PAGAR')).toBeTruthy();
    expect(getByText(formatNum(5500))).toBeTruthy();
  });

  it('should navigate to QRPayProcessing with route params when confirming payment', () => {
    const replace = jest.fn();
    const params = { ...baseParams, installments: 1 };
    const { getAllByText, navigation } = setup(params, { replace });

    const [, confirmButton] = getAllByText('CONFIRMAR PAGO');
    fireEvent.press(confirmButton);

    expect(replace).toHaveBeenCalledWith(
      'QRPayProcessing',
      expect.objectContaining(params),
    );
    expect(navigation.replace).toBe(replace);
  });
});
