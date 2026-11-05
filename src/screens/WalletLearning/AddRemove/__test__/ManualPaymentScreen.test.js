import { render, fireEvent, waitFor } from '../../../../utils/test-utils';
import { navigation as navigationMock } from '../../../../utils/mockNavigation/mocks/navigation';

import ManualPaymentScreen from '../ManualPaymentScreen';
import { holdingsAccess } from '../../../../dataAccess/holdings';
import { alertNotification } from '../../../../utils/functions/alertNotification';
import { SCREEN_NAME } from '../../../../constants';

jest.mock('../../../../utils/functions/alertNotification', () => ({ alertNotification: jest.fn() }));

const wallet = {
  bills: [{ id: 1, image: 'bill1', amount: 100, quantity: 2 }],
  coins: [{ id: 2, image: 'coin1', amount: 5, quantity: 3 }],
  total: 215,
};

const setup = (amount, state = {}) =>
  render(ManualPaymentScreen, { wallet, currentUser: { id: 7 }, ...state }, { kind: 'wallet', amount });

describe('ManualPaymentScreen', () => {
  beforeEach(() => {
    navigationMock.navigate.mockClear();
    alertNotification.mockClear();
    jest.spyOn(holdingsAccess.wallet, 'applyChanges').mockResolvedValue();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('shows the amount to pay and how much is missing', () => {
    const { getByText, getAllByText } = setup(150);

    expect(getByText('TOTAL')).toBeTruthy();
    expect(getByText('TE FALTA PAGAR')).toBeTruthy();
    expect(getAllByText(/150/)).toHaveLength(2);
  });

  it('blocks CONFIRMAR while the handed money does not cover the amount', () => {
    const { getByText } = setup(150);

    fireEvent.press(getByText('CONFIRMAR'));

    expect(holdingsAccess.wallet.applyChanges).not.toHaveBeenCalled();
  });

  it('reports exact payment and saves the bills handed over', async () => {
    const waitRefresh = jest.fn(async () => {});
    const { getByText, getByTestId } = setup(100, { waitRefresh });

    fireEvent.press(getByTestId('money-item-add-bill1'));

    expect(getByText('PAGASTE JUSTO')).toBeTruthy();
    fireEvent.press(getByText('CONFIRMAR'));

    await waitFor(() =>
      expect(holdingsAccess.wallet.applyChanges).toHaveBeenCalledWith(7, { removed: [{ money_id: 1, quantity: 1 }] }),
    );
    expect(waitRefresh).toHaveBeenCalled();
    expect(alertNotification).toHaveBeenCalledWith('SE REALIZO EL PAGO CORRECTAMENTE!', 'success');
    expect(navigationMock.popTo).toHaveBeenCalledWith(SCREEN_NAME.WALLET_LEARNING_HOME);
  });

  it('shows the change when the user overpays and reminds them to load it', async () => {
    const { getByText, getByTestId } = setup(90);

    fireEvent.press(getByTestId('money-item-add-bill1'));

    expect(getByText('TU VUELTO ES ')).toBeTruthy();
    fireEvent.press(getByText('CONFIRMAR'));

    await waitFor(() => expect(alertNotification).toHaveBeenCalledWith(expect.stringContaining('VUELTO'), 'info'));
  });

  it('goes back on VOLVER without touching the wallet', () => {
    const { getByText } = setup(150);

    fireEvent.press(getByText('VOLVER'));

    expect(navigationMock.goBack).toHaveBeenCalled();
    expect(holdingsAccess.wallet.applyChanges).not.toHaveBeenCalled();
  });
});
