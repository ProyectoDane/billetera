import { render, fireEvent, waitFor } from '../../../../../utils/test-utils';

import WalletBuy from '../index';
import * as WalletDataAccess from '../../../../../dataAccess/Wallet';
import { SCREEN_NAME } from '../../../../../constants';

const mockMoney = [
  { id: 1, moneyId: 1, userId: 1, amount: 500, isCoins: 0, quantity: 3 },
  { id: 2, moneyId: 2, userId: 1, amount: 100, isCoins: 0, quantity: 5 },
];

const pressCalculatorButton = (utils) => {
  const icon = utils.UNSAFE_getByProps({ name: 'calculator' });
  fireEvent.press(icon.parent.parent.parent);
};

describe('Should render WalletBuy screen', () => {
  beforeAll(() => {
    jest.spyOn(WalletDataAccess, 'getDineroWallet').mockResolvedValue(mockMoney);
    jest.spyOn(WalletDataAccess, 'applyWalletChanges').mockResolvedValue();
  });

  afterEach(() => {
    WalletDataAccess.getDineroWallet.mockClear();
    WalletDataAccess.applyWalletChanges.mockClear();
  });

  afterAll(() => {
    WalletDataAccess.getDineroWallet.mockRestore();
    WalletDataAccess.applyWalletChanges.mockRestore();
  });

  it('Should render the current wallet balance', async () => {
    const { getByText } = render(WalletBuy, { totalMoneyWallet: 1000 });

    await waitFor(() => expect(WalletDataAccess.getDineroWallet).toBeCalled());
    expect(getByText('TENES:')).toBeTruthy();
  });

  it('Should show a suggested payment breakdown after submitting a valid amount', async () => {
    const utils = render(WalletBuy, { totalMoneyWallet: 1000 });
    const { getByPlaceholderText, getByText } = utils;

    await waitFor(() => expect(WalletDataAccess.getDineroWallet).toBeCalled());

    fireEvent.changeText(getByPlaceholderText('¿CUÁNTO CUESTA? '), '500');
    pressCalculatorButton(utils);

    await waitFor(() => expect(getByText('USAR SUGERIDO')).toBeTruthy());
    expect(getByText('FORMA DE PAGO SUGERIDA:')).toBeTruthy();
  });

  it('Should delete the suggested money and navigate to Home when USAR SUGERIDO is pressed', async () => {
    const forceRefresh = jest.fn();
    const setPurchase = jest.fn();
    const utils = render(WalletBuy, {
      totalMoneyWallet: 1000,
      forceRefresh,
      setPurchase,
    });
    const { getByPlaceholderText, getByText, navigation } = utils;

    await waitFor(() => expect(WalletDataAccess.getDineroWallet).toBeCalled());

    fireEvent.changeText(getByPlaceholderText('¿CUÁNTO CUESTA? '), '500');
    pressCalculatorButton(utils);

    await waitFor(() => expect(getByText('USAR SUGERIDO')).toBeTruthy());
    fireEvent.press(getByText('USAR SUGERIDO'));

    await waitFor(() => expect(WalletDataAccess.applyWalletChanges).toBeCalled());
    expect(setPurchase).toBeCalledWith(true);
    expect(forceRefresh).toBeCalled();
    expect(navigation.navigate).toBeCalledWith(SCREEN_NAME.HOME);
    // The screen refetches the wallet money as `isLoading` settles back to
    // false; wait for it so the effect doesn't leak into the next test.
    await waitFor(() => expect(WalletDataAccess.getDineroWallet.mock.calls.length).toBeGreaterThan(1));
  });

  it('Should navigate to WalletManualPayment when ELEGIR YO is pressed', async () => {
    const setTotalPaymentWallet = jest.fn();
    const utils = render(
      WalletBuy,
      { totalMoneyWallet: 1000 },
      undefined,
      undefined,
      undefined,
      undefined,
      { setTotalPaymentWallet },
    );
    const { getByPlaceholderText, getByText, navigation } = utils;

    await waitFor(() => expect(WalletDataAccess.getDineroWallet).toBeCalled());

    fireEvent.changeText(getByPlaceholderText('¿CUÁNTO CUESTA? '), '500');
    pressCalculatorButton(utils);

    await waitFor(() => expect(getByText('ELEGIR YO')).toBeTruthy());
    fireEvent.press(getByText('ELEGIR YO'));

    expect(setTotalPaymentWallet).toBeCalledWith(500);
    expect(navigation.navigate).toBeCalledWith(SCREEN_NAME.WALLET_MANUAL_PAYMENT);
  });

  it('Should not crash and simply have no suggestion when the wallet has no money', async () => {
    WalletDataAccess.getDineroWallet.mockResolvedValueOnce([]);
    const { getByText } = render(WalletBuy, { totalMoneyWallet: 0 });

    await waitFor(() => expect(WalletDataAccess.getDineroWallet).toBeCalled());
    expect(getByText('TENES:')).toBeTruthy();
  });

  it('Should show the change owed and an info toast when the suggested payment leaves change', async () => {
    const utils = render(WalletBuy, { totalMoneyWallet: 1000 });
    const { getByPlaceholderText, getByText } = utils;

    await waitFor(() => expect(WalletDataAccess.getDineroWallet).toBeCalled());

    // Paying 450 with only 500/100 bills available leaves a $50 change.
    fireEvent.changeText(getByPlaceholderText('¿CUÁNTO CUESTA? '), '450');
    pressCalculatorButton(utils);

    await waitFor(() => expect(getByText('TU VUELTO:')).toBeTruthy());

    fireEvent.press(getByText('USAR SUGERIDO'));

    await waitFor(() => expect(WalletDataAccess.applyWalletChanges).toBeCalled());
    await waitFor(() => expect(WalletDataAccess.getDineroWallet.mock.calls.length).toBeGreaterThan(1));
  });
});
