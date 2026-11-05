import { Alert } from 'react-native';
import { render, fireEvent, waitFor } from '../../../../utils/test-utils';
import { navigation as navigationMock } from '../../../../utils/mockNavigation/mocks/navigation';

import AddRemoveScreen from '../AddRemoveScreen';
import { holdingsAccess } from '../../../../dataAccess/holdings';
import { SCREEN_NAME } from '../../../../constants';

const wallet = {
  bills: [{ id: 1, image: 'bill1', amount: 100, quantity: 2 }],
  coins: [{ id: 2, image: 'coin1', amount: 5, quantity: 3 }],
  total: 215,
};

const lastBeforeRemoveListener = () =>
  navigationMock.addListener.mock.calls.filter(([event]) => event === 'beforeRemove').pop()?.[1];

const setup = (state = {}) =>
  render(AddRemoveScreen, { wallet, currentUser: { id: 7 }, ...state }, { kind: 'wallet' }, undefined, { dispatch: jest.fn() });

describe('AddRemoveScreen', () => {
  beforeEach(() => {
    navigationMock.addListener.mockClear();
    navigationMock.navigate.mockClear();
    jest.spyOn(holdingsAccess.wallet, 'applyChanges').mockResolvedValue();
    jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('shows the title, the current total and both tabs', () => {
    const { getByText, getAllByText } = setup();

    expect(getByText('MI BILLETERA')).toBeTruthy();
    expect(getByText(/215/)).toBeTruthy();
    expect(getAllByText('BILLETES').length).toBeGreaterThan(0);
    expect(getAllByText('MONEDAS').length).toBeGreaterThan(0);
  });

  it('keeps GUARDAR disabled until something changes', () => {
    const { getByText } = setup();

    fireEvent.press(getByText('GUARDAR'));

    expect(holdingsAccess.wallet.applyChanges).not.toHaveBeenCalled();
  });

  it('recomputes the total as the draft changes and only guards navigation once edited', () => {
    const { getByTestId, getByText } = setup();

    expect(lastBeforeRemoveListener()).toBeUndefined();
    fireEvent.press(getByTestId('money-item-add-bill1'));

    expect(getByText(/315/)).toBeTruthy();
    expect(lastBeforeRemoveListener()).toEqual(expect.any(Function));
  });

  it('saves only the difference against the snapshot and goes home', async () => {
    const waitRefresh = jest.fn(async () => {});
    const { getByTestId, getByText } = setup({ waitRefresh });

    fireEvent.press(getByTestId('money-item-add-bill1'));
    fireEvent.press(getByText('GUARDAR'));

    await waitFor(() =>
      expect(holdingsAccess.wallet.applyChanges).toHaveBeenCalledWith(7, {
        added: [{ money_id: 1, quantity: 1 }],
        removed: [],
      }),
    );
    expect(waitRefresh).toHaveBeenCalled();
    expect(navigationMock.popTo).toHaveBeenCalledWith(SCREEN_NAME.WALLET_LEARNING_HOME);
  });

  it('asks before leaving with unsaved changes and discards on confirmation', () => {
    const dispatch = jest.fn();
    const { getByTestId } = render(AddRemoveScreen, { wallet, currentUser: { id: 7 } }, { kind: 'wallet' }, undefined, { dispatch });

    fireEvent.press(getByTestId('money-item-add-bill1'));
    const preventDefault = jest.fn();
    const action = { type: 'GO_BACK' };
    lastBeforeRemoveListener()({ preventDefault, data: { action } });

    expect(preventDefault).toHaveBeenCalled();
    const buttons = Alert.alert.mock.calls[0][2];
    buttons.find((button) => button.text === 'DESCARTAR').onPress();
    expect(dispatch).toHaveBeenCalledWith(action);
  });

  it('uses the savings snapshot and title when opened for savings', () => {
    const savings = { bills: [], coins: [{ id: 2, image: 'coin1', amount: 5, quantity: 1 }], total: 5 };
    const { getByText } = render(AddRemoveScreen, { savings }, { kind: 'savings' });

    expect(getByText('MIS AHORROS')).toBeTruthy();
    expect(getByText(/\$5/)).toBeTruthy();
  });
});
