import { render, fireEvent, waitFor } from '../../../../utils/test-utils';

import BuyScreen from '../BuyScreen';
import { holdingsAccess } from '../../../../dataAccess/holdings';
import { SCREEN_NAME } from '../../../../constants';

const mockMoney = [
  { id: 1, moneyId: 1, userId: 1, amount: 500, isCoins: 0, quantity: 3 },
  { id: 2, moneyId: 2, userId: 1, amount: 100, isCoins: 0, quantity: 5 },
];

const pressCalculatorButton = (utils) => {
  const icon = utils.UNSAFE_getByProps({ name: 'calculator' });
  fireEvent.press(icon.parent.parent.parent);
};

const setup = (kind = 'wallet', state = {}) =>
  render(BuyScreen, { [kind]: { total: 1000 }, currentUser: { id: 1 }, ...state }, { kind });

const suggest = async (utils, amount) => {
  await waitFor(() => expect(holdingsAccess.wallet.getDinero).toHaveBeenCalled());
  fireEvent.changeText(utils.getByPlaceholderText('¿CUÁNTO CUESTA? '), amount);
  pressCalculatorButton(utils);
  await waitFor(() => expect(utils.getByText('USAR SUGERIDO')).toBeTruthy());
};

describe('BuyScreen', () => {
  beforeEach(() => {
    jest.spyOn(holdingsAccess.wallet, 'getDinero').mockResolvedValue(mockMoney);
    jest.spyOn(holdingsAccess.wallet, 'applyChanges').mockResolvedValue();
    jest.spyOn(holdingsAccess.savings, 'getDinero').mockResolvedValue([]);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('shows the balance of the requested holdings', async () => {
    const { getByText } = setup();

    await waitFor(() => expect(holdingsAccess.wallet.getDinero).toHaveBeenCalledWith(1));
    expect(getByText('TENES:')).toBeTruthy();
    expect(getByText(/1\.000/)).toBeTruthy();
  });

  it('reads the savings when opened for savings', async () => {
    setup('savings');

    await waitFor(() => expect(holdingsAccess.savings.getDinero).toHaveBeenCalledWith(1));
    expect(holdingsAccess.wallet.getDinero).not.toHaveBeenCalled();
  });

  it('suggests a payment breakdown for a valid amount', async () => {
    const utils = setup();

    await suggest(utils, '500');

    expect(utils.getByText('FORMA DE PAGO SUGERIDA:')).toBeTruthy();
    expect(utils.getByText('1 BILLETE DE $500')).toBeTruthy();
  });

  it('applies the suggested payment, refreshes and goes home', async () => {
    const waitRefresh = jest.fn(async () => {});
    const setPurchase = jest.fn();
    const utils = setup('wallet', { waitRefresh, setPurchase });

    await suggest(utils, '500');
    fireEvent.press(utils.getByText('USAR SUGERIDO'));

    await waitFor(() =>
      expect(holdingsAccess.wallet.applyChanges).toHaveBeenCalledWith(1, { removed: [{ money_id: 1, quantity: 1 }] }),
    );
    expect(setPurchase).toHaveBeenCalledWith(true);
    expect(waitRefresh).toHaveBeenCalled();
    expect(utils.navigation.popTo).toHaveBeenCalledWith(SCREEN_NAME.WALLET_LEARNING_HOME);
  });

  it('hands the amount to the manual payment screen on ELEGIR YO', async () => {
    const utils = setup();

    await suggest(utils, '500');
    fireEvent.press(utils.getByText('ELEGIR YO'));

    expect(utils.navigation.navigate).toHaveBeenCalledWith(SCREEN_NAME.WALLET_MANUAL_PAYMENT, { kind: 'wallet', amount: 500 });
  });

  it('shows the change owed when the suggestion overshoots', async () => {
    const utils = setup();

    await suggest(utils, '450');

    expect(utils.getByText('TU VUELTO:')).toBeTruthy();
  });

  it('renders without a suggestion when the wallet is empty', async () => {
    holdingsAccess.wallet.getDinero.mockResolvedValueOnce([]);
    const { getByText, queryByText } = setup('wallet', { wallet: { total: 0 } });

    await waitFor(() => expect(holdingsAccess.wallet.getDinero).toHaveBeenCalled());
    expect(getByText('TENES:')).toBeTruthy();
    expect(queryByText('USAR SUGERIDO')).toBeNull();
  });
});
