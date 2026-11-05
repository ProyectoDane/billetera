import { render, fireEvent, waitFor } from '../../../../utils/test-utils';
import { Alert } from 'react-native';

import PaymentSimulationSettings from '../index';
import * as PaymentSettingsDataAccess from '../../../../dataAccess/PaymentSimulationSettings';
import { DEFAULT_PAYMENT_SETTINGS } from '../../../../dataAccess/PaymentSimulationSettings';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

const setup = async (addRemoveOverrides) => {
  const utils = render(PaymentSimulationSettings, addRemoveOverrides);
  await waitFor(() => expect(utils.getByText('GUARDAR')).toBeTruthy());
  return utils;
};

describe('PaymentSimulationSettings screen', () => {
  beforeEach(() => {
    jest.spyOn(PaymentSettingsDataAccess, 'getPaymentSettings').mockResolvedValue(DEFAULT_PAYMENT_SETTINGS);
    jest.spyOn(PaymentSettingsDataAccess, 'savePaymentSettings').mockResolvedValue();
  });

  afterEach(() => {
    PaymentSettingsDataAccess.getPaymentSettings.mockRestore();
    PaymentSettingsDataAccess.savePaymentSettings.mockRestore();
    Alert.alert.mockClear();
  });

  it('should load settings for the current user id on mount', async () => {
    await setup({ currentUser: { id: 42 } });

    expect(PaymentSettingsDataAccess.getPaymentSettings).toHaveBeenCalledWith(42);
  });

  it('should default to userId=1 when there is no currentUser id', async () => {
    await setup({ currentUser: {} });

    expect(PaymentSettingsDataAccess.getPaymentSettings).toHaveBeenCalledWith(1);
  });

  it('should render the loaded merchant name in the input', async () => {
    const { getByDisplayValue } = await setup();

    expect(getByDisplayValue(DEFAULT_PAYMENT_SETTINGS.merchantName)).toBeTruthy();
  });

  it('should render VISA/Mastercard "last 3 digits" input only when enabled', async () => {
    PaymentSettingsDataAccess.getPaymentSettings.mockResolvedValue({
      ...DEFAULT_PAYMENT_SETTINGS,
      visaEnabled: true,
      visaLast3: '123',
    });
    const { getByText, getByDisplayValue } = await setup();

    expect(getByText('Habilitar Tarjeta de Crédito VISA')).toBeTruthy();
    expect(getByDisplayValue('123')).toBeTruthy();
  });

  it('should call navigation.goBack when the back button is pressed', async () => {
    const { getByText, navigation } = await setup();

    fireEvent.press(getByText('‹'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  describe('Validation', () => {
    it('should show an error and not save when accountBalance is not numeric', async () => {
      const { getByDisplayValue, getByText, queryByText } = await setup();

      const balanceInput = getByDisplayValue(String(DEFAULT_PAYMENT_SETTINGS.accountBalance));
      // The onChangeText handler strips any characters that aren't digits,
      // dots or commas, so this ends up as the still-invalid numeric string "1.2.3".
      fireEvent.changeText(balanceInput, '1.2.3');
      fireEvent.press(getByText('GUARDAR'));

      expect(queryByText(/Ingresá un monto numérico válido/)).toBeTruthy();
      expect(PaymentSettingsDataAccess.savePaymentSettings).not.toHaveBeenCalled();
    });

    it('should show an error when originAccountNumber does not have 22 digits', async () => {
      const { getByDisplayValue, getByText } = await setup();

      const originInput = getByDisplayValue(DEFAULT_PAYMENT_SETTINGS.originAccountNumber);
      fireEvent.changeText(originInput, '12345');
      fireEvent.press(getByText('GUARDAR'));

      expect(getByText(/Debe tener 22 dígitos numéricos/)).toBeTruthy();
      expect(PaymentSettingsDataAccess.savePaymentSettings).not.toHaveBeenCalled();
    });

    it('should show an error when merchantCUIT has an invalid format', async () => {
      const { getByDisplayValue, getByText } = await setup();

      const cuitInput = getByDisplayValue(DEFAULT_PAYMENT_SETTINGS.merchantCUIT);
      fireEvent.changeText(cuitInput, '123');
      fireEvent.press(getByText('GUARDAR'));

      expect(getByText(/Formato inválido/)).toBeTruthy();
      expect(PaymentSettingsDataAccess.savePaymentSettings).not.toHaveBeenCalled();
    });

    it('should show a toast/alert asking to review invalid fields', async () => {
      const { getByDisplayValue, getByText } = await setup();

      const balanceInput = getByDisplayValue(String(DEFAULT_PAYMENT_SETTINGS.accountBalance));
      fireEvent.changeText(balanceInput, '1.2.3');
      fireEvent.press(getByText('GUARDAR'));

      expect(Alert.alert).toHaveBeenCalledWith(
        'PELIGRO',
        'Revisá los campos marcados en rojo antes de guardar.',
        expect.any(Array),
      );
    });
  });

  describe('Save', () => {
    it('should save the settings and navigate back on success', async () => {
      const { getByDisplayValue, getByText, navigation } = await setup();

      const merchantNameInput = getByDisplayValue(DEFAULT_PAYMENT_SETTINGS.merchantName);
      fireEvent.changeText(merchantNameInput, 'Nuevo comercio');
      fireEvent.press(getByText('GUARDAR'));

      await waitFor(() => expect(PaymentSettingsDataAccess.savePaymentSettings).toHaveBeenCalled());
      expect(PaymentSettingsDataAccess.savePaymentSettings).toHaveBeenCalledWith(
        1,
        expect.objectContaining({ merchantName: 'Nuevo comercio' }),
      );
      expect(navigation.goBack).toHaveBeenCalled();
    });

    it('should normalize an empty accountBalance to the default value on save', async () => {
      const { getByDisplayValue, getByText } = await setup();

      const balanceInput = getByDisplayValue(String(DEFAULT_PAYMENT_SETTINGS.accountBalance));
      fireEvent.changeText(balanceInput, '');
      fireEvent.press(getByText('GUARDAR'));

      await waitFor(() => expect(PaymentSettingsDataAccess.savePaymentSettings).toHaveBeenCalled());
      expect(PaymentSettingsDataAccess.savePaymentSettings).toHaveBeenCalledWith(
        1,
        expect.objectContaining({ accountBalance: DEFAULT_PAYMENT_SETTINGS.accountBalance }),
      );
    });
  });
});
