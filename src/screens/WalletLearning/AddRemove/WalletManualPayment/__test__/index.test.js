import { render, fireEvent, waitFor } from '../../../../../utils/test-utils';
import { alertNotification } from '../../../../../utils/functions/alertNotification';
import * as utils from '../../utils';

import WalletManualPayment from '../WalletManualPayment';

jest.mock('../../../../../utils/functions/alertNotification', () => ({
  alertNotification: jest.fn(),
}));

const currentUser = { id: 7 };

const baseAddRemoveOverrides = {
  actualBills: [{ id: 1, image: 'bill1', amount: 100, quantity: 1 }],
  actualCoins: [{ id: 2, image: 'coin1', amount: 5, quantity: 1 }],
  totalMoneyWallet: 300,
  initialBillsMoneyWallet: [{ id: 1, image: 'bill1', amount: 100, quantity: 2 }],
  initialCoinsMoneyWallet: [{ id: 2, image: 'coin1', amount: 5, quantity: 2 }],
  currentUser,
  waitRefresh: jest.fn().mockResolvedValue(),
};

const setup = (manualPaymentOverrides = {}) =>
  render(
    WalletManualPayment,
    baseAddRemoveOverrides,
    undefined,
    undefined,
    { dispatch: jest.fn() },
    undefined,
    { totalPaymentWallet: 0, setTotalPaymentWallet: jest.fn(), ...manualPaymentOverrides },
  );

describe('WalletManualPayment screen', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render the ManualPayment UI with the wallet total', () => {
    const { getByText } = setup();

    expect(getByText('TOTAL')).toBeTruthy();
  });

  it('should save, refresh, and show a success toast when the change is exact', async () => {
    const innerSaveSpy = jest.spyOn(utils, 'innerSaveManualPayment').mockResolvedValue();
    const { getByText, navigation } = setup({ totalPaymentWallet: 0 });

    fireEvent.press(getByText('CONFIRMAR'));

    await waitFor(() => expect(innerSaveSpy).toHaveBeenCalledWith(
      currentUser.id,
      baseAddRemoveOverrides.initialCoinsMoneyWallet,
      baseAddRemoveOverrides.actualCoins,
      baseAddRemoveOverrides.initialBillsMoneyWallet,
      baseAddRemoveOverrides.actualBills,
    ));
    await waitFor(() => expect(baseAddRemoveOverrides.waitRefresh).toHaveBeenCalled());
    await waitFor(() =>
      expect(alertNotification).toHaveBeenCalledWith(
        'SE REALIZO EL PAGO CORRECTAMENTE!',
        'success',
      )
    );
    await waitFor(() => expect(navigation.navigate).toHaveBeenCalledWith('Home'));

    innerSaveSpy.mockRestore();
  });

  it('should show an informational toast about the remaining change when totalPaymentWallet is not zero', async () => {
    const innerSaveSpy = jest.spyOn(utils, 'innerSaveManualPayment').mockResolvedValue();
    const { getByText } = setup({ totalPaymentWallet: -25 });

    fireEvent.press(getByText('CONFIRMAR'));

    await waitFor(() =>
      expect(alertNotification).toHaveBeenCalledWith(
        expect.stringContaining('ACORDATE DE CARGAR TU VUELTO'),
        'info',
      ),
    );

    innerSaveSpy.mockRestore();
  });
});
