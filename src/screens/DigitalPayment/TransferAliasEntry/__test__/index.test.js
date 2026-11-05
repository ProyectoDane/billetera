import { Alert } from 'react-native';
import { render, fireEvent, waitFor } from '../../../../utils/test-utils';

import TransferAliasEntry from '../index';
import * as PaymentSimulationSettings from '../../../../dataAccess/PaymentSimulationSettings';

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

describe('TransferAliasEntry screen', () => {
  beforeEach(() => {
    jest.spyOn(PaymentSimulationSettings, 'getPaymentSettings').mockResolvedValue(
      PaymentSimulationSettings.DEFAULT_PAYMENT_SETTINGS,
    );
  });

  afterEach(() => {
    PaymentSimulationSettings.getPaymentSettings.mockRestore();
  });

  it('renders the initial form with title, label and input', () => {
    const { getByText, getByPlaceholderText } = render(TransferAliasEntry);

    expect(getByText('TRANSFERIR DINERO')).toBeTruthy();
    expect(getByText('INGRESÁ EL CBU O ALIAS DE LA CUENTA DESTINO')).toBeTruthy();
    expect(getByPlaceholderText('Ej: mi.alias.cbu o 22 dígitos')).toBeTruthy();
  });

  it('shows a validation error and keeps the button disabled when the value is invalid on blur', () => {
    const { getByPlaceholderText, getByText, queryByText } = render(TransferAliasEntry);

    expect(
      queryByText('INGRESÁ UN CBU VÁLIDO (22 DÍGITOS) O UN ALIAS VÁLIDO (6 A 20 CARACTERES)'),
    ).toBeNull();

    const input = getByPlaceholderText('Ej: mi.alias.cbu o 22 dígitos');
    fireEvent.changeText(input, 'ab');
    fireEvent(input, 'blur');

    expect(
      getByText('INGRESÁ UN CBU VÁLIDO (22 DÍGITOS) O UN ALIAS VÁLIDO (6 A 20 CARACTERES)'),
    ).toBeTruthy();

    fireEvent.press(getByText('SIGUIENTE'));
    expect(PaymentSimulationSettings.getPaymentSettings).not.toHaveBeenCalled();
  });

  it('shows the error and does not proceed when SIGUIENTE is pressed with an empty/invalid value', () => {
    const { getByText, queryByText } = render(TransferAliasEntry);

    fireEvent.press(getByText('SIGUIENTE'));

    expect(
      queryByText('INGRESÁ UN CBU VÁLIDO (22 DÍGITOS) O UN ALIAS VÁLIDO (6 A 20 CARACTERES)'),
    ).toBeTruthy();
    expect(PaymentSimulationSettings.getPaymentSettings).not.toHaveBeenCalled();
  });

  it('shows the processing spinner and navigates with alias data after continuing with a valid alias', async () => {
    const { getByPlaceholderText, getByText, queryByText, navigation } = render(
      TransferAliasEntry,
      { currentUser: { id: 7 } },
    );

    const input = getByPlaceholderText('Ej: mi.alias.cbu o 22 dígitos');
    fireEvent.changeText(input, 'mi.alias.cbu');

    fireEvent.press(getByText('SIGUIENTE'));

    await waitFor(() => expect(getByText('Buscando datos del destinatario...')).toBeTruthy());
    expect(queryByText('INGRESÁ EL CBU O ALIAS DE LA CUENTA DESTINO')).toBeNull();

    await waitFor(() => expect(PaymentSimulationSettings.getPaymentSettings).toHaveBeenCalledWith(7));

    await waitFor(
      () =>
        expect(navigation.navigate).toHaveBeenCalledWith('TransferRecipient', {
          cbuOrAlias: 'mi.alias.cbu',
          recipientCBU: PaymentSimulationSettings.DEFAULT_PAYMENT_SETTINGS.merchantAccountNumber,
          recipientName: PaymentSimulationSettings.DEFAULT_PAYMENT_SETTINGS.merchantName,
          recipientCUIT: PaymentSimulationSettings.DEFAULT_PAYMENT_SETTINGS.merchantCUIT,
          originAccountNumber:
            PaymentSimulationSettings.DEFAULT_PAYMENT_SETTINGS.originAccountNumber,
          settings: PaymentSimulationSettings.DEFAULT_PAYMENT_SETTINGS,
        }),
      { timeout: 4000 },
    );
  }, 10000);

  it('uses the entered value as recipientCBU when a valid CBU (22 digits) is entered', async () => {
    const cbu = '1234567890123456789012';
    const { getByPlaceholderText, getByText, navigation } = render(TransferAliasEntry);

    const input = getByPlaceholderText('Ej: mi.alias.cbu o 22 dígitos');
    fireEvent.changeText(input, cbu);

    fireEvent.press(getByText('SIGUIENTE'));

    await waitFor(() => expect(PaymentSimulationSettings.getPaymentSettings).toHaveBeenCalled());

    await waitFor(
      () =>
        expect(navigation.navigate).toHaveBeenCalledWith(
          'TransferRecipient',
          expect.objectContaining({ cbuOrAlias: cbu, recipientCBU: cbu }),
        ),
      { timeout: 4000 },
    );
  }, 10000);

  it('falls back to the default userId (1) when there is no currentUser', async () => {
    const { getByPlaceholderText, getByText } = render(TransferAliasEntry, { currentUser: null });

    const input = getByPlaceholderText('Ej: mi.alias.cbu o 22 dígitos');
    fireEvent.changeText(input, 'mi.alias.cbu');

    fireEvent.press(getByText('SIGUIENTE'));

    await waitFor(() => expect(PaymentSimulationSettings.getPaymentSettings).toHaveBeenCalledWith(1));
  });

  it('calls navigation.goBack when the back button is pressed', () => {
    const { getByText, navigation } = render(TransferAliasEntry);

    fireEvent.press(getByText('‹'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('opens the options menu and navigates to PaymentSimulationSettings when selected', () => {
    const { getByLabelText, navigation } = render(TransferAliasEntry);

    fireEvent.press(getByLabelText('Opciones de la simulación'));

    expect(Alert.alert).toHaveBeenCalledWith(
      'Opciones de la simulación',
      undefined,
      expect.any(Array),
    );

    const buttons = Alert.alert.mock.calls[Alert.alert.mock.calls.length - 1][2];
    const configureButton = buttons.find((b) => b.text === 'Configurar simulación');
    configureButton.onPress();

    expect(navigation.navigate).toHaveBeenCalledWith('PaymentSimulationSettings');
  });
});
