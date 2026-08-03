import { render, fireEvent, waitFor } from '../../../../utils/test-utils';

import QRPayMerchant from '../index';
import { navigation as navigationMock } from '../../../../utils/mockNavigation/mocks';
import * as PaymentSimulationSettingsDataAccess from '../../../../dataAccess/PaymentSimulationSettings';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

const settings = {
  ...PaymentSimulationSettingsDataAccess.DEFAULT_PAYMENT_SETTINGS,
  merchantName: 'Kiosco de Prueba',
};

const setup = (params) => render(QRPayMerchant, undefined, params);

describe('QRPayMerchant screen', () => {
  beforeEach(() => {
    jest
      .spyOn(PaymentSimulationSettingsDataAccess, 'getPaymentSettings')
      .mockResolvedValue(settings);
  });

  afterEach(() => {
    PaymentSimulationSettingsDataAccess.getPaymentSettings.mockRestore();
    navigationMock.navigate.mockClear();
  });

  it('should load and render the merchant name from settings', async () => {
    const { getByText } = setup({ flowType: 'fixed' });

    await waitFor(() => expect(getByText('Kiosco de Prueba')).toBeTruthy());
    expect(PaymentSimulationSettingsDataAccess.getPaymentSettings).toHaveBeenCalledWith(1);
  });

  it('should render a fixed formatted amount when flowType is "fixed"', async () => {
    const { getByText, queryByPlaceholderText } = setup({ flowType: 'fixed' });

    await waitFor(() => expect(getByText('Kiosco de Prueba')).toBeTruthy());
    expect(queryByPlaceholderText('0')).toBeNull();
  });

  it('should navigate to QRPayPaymentSource with merchant/amount/settings when continuing on fixed flow', async () => {
    const { getByText, navigation } = setup({ flowType: 'fixed' });

    await waitFor(() => expect(getByText('Kiosco de Prueba')).toBeTruthy());

    fireEvent.press(getByText('CONTINUAR'));

    expect(navigation.navigate).toHaveBeenCalledWith(
      'QRPayPaymentSource',
      expect.objectContaining({ merchant: 'Kiosco de Prueba', settings }),
    );
    const [, callArgs] = navigation.navigate.mock.calls[0];
    expect(callArgs.amount).toBeGreaterThanOrEqual(1000);
    expect(callArgs.amount).toBeLessThanOrEqual(50000);
  });

  it('should render a text input for the amount when flowType is "manual"', async () => {
    const { getByText, getByPlaceholderText } = setup({ flowType: 'manual' });

    await waitFor(() => expect(getByText('Kiosco de Prueba')).toBeTruthy());
    expect(getByPlaceholderText('0')).toBeTruthy();
  });

  it('should show a validation error and not navigate when continuing without a valid amount', async () => {
    const { getByText, queryByText, navigation } = setup({ flowType: 'manual' });

    await waitFor(() => expect(getByText('Kiosco de Prueba')).toBeTruthy());

    expect(queryByText('INGRESÁ UN MONTO VÁLIDO')).toBeNull();

    fireEvent.press(getByText('CONTINUAR'));

    expect(getByText('INGRESÁ UN MONTO VÁLIDO')).toBeTruthy();
    expect(navigation.navigate).not.toHaveBeenCalled();
  });

  it('should navigate to QRPayPaymentSource with the entered amount on the manual flow', async () => {
    const { getByText, getByPlaceholderText, navigation } = setup({ flowType: 'manual' });

    await waitFor(() => expect(getByText('Kiosco de Prueba')).toBeTruthy());

    fireEvent.changeText(getByPlaceholderText('0'), '2500');
    fireEvent.press(getByText('CONTINUAR'));

    expect(navigation.navigate).toHaveBeenCalledWith('QRPayPaymentSource', {
      merchant: 'Kiosco de Prueba',
      amount: 2500,
      settings,
    });
  });
});
