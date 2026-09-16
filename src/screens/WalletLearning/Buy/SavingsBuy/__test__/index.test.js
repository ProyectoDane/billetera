import { render, fireEvent, waitFor } from '../../../../../utils/test-utils';

import SavingsBuy from '../index';
import * as SavingsDataAccess from '../../../../../dataAccess/Savings';
import { SCREEN_NAME } from '../../../../../constants';

const mockMoney = [
  { id: 1, moneyId: 1, userId: 1, amount: 500, isCoins: 0, quantity: 3 },
  { id: 2, moneyId: 2, userId: 1, amount: 100, isCoins: 0, quantity: 5 },
];

const pressCalculatorButton = (utils) => {
  const icon = utils.UNSAFE_getByProps({ name: 'calculator' });
  fireEvent.press(icon.parent.parent.parent);
};

describe('Should render SavingsBuy screen', () => {
  beforeAll(() => {
    jest.spyOn(SavingsDataAccess, 'getDineroSaving').mockResolvedValue(mockMoney);
    jest.spyOn(SavingsDataAccess, 'applySavingChanges').mockResolvedValue();
  });

  afterEach(() => {
    SavingsDataAccess.getDineroSaving.mockClear();
    SavingsDataAccess.applySavingChanges.mockClear();
  });

  afterAll(() => {
    SavingsDataAccess.getDineroSaving.mockRestore();
    SavingsDataAccess.applySavingChanges.mockRestore();
  });

  it('Should render the current savings balance', async () => {
    const { getByText } = render(SavingsBuy, { totalMoneySavings: 1000 });

    await waitFor(() => expect(SavingsDataAccess.getDineroSaving).toBeCalled());
    expect(getByText('TENES:')).toBeTruthy();
  });

  it('Should show a suggested payment breakdown after submitting a valid amount', async () => {
    const utils = render(SavingsBuy, { totalMoneySavings: 1000 });
    const { getByPlaceholderText, getByText } = utils;

    await waitFor(() => expect(SavingsDataAccess.getDineroSaving).toBeCalled());

    fireEvent.changeText(getByPlaceholderText('¿CUÁNTO CUESTA? '), '500');
    pressCalculatorButton(utils);

    await waitFor(() => expect(getByText('USAR SUGERIDO')).toBeTruthy());
    expect(getByText('FORMA DE PAGO SUGERIDA:')).toBeTruthy();
  });

  it('Should delete the suggested money and navigate to Home when USAR SUGERIDO is pressed', async () => {
    const forceRefresh = jest.fn();
    const setPurchase = jest.fn();
    const utils = render(SavingsBuy, {
      totalMoneySavings: 1000,
      forceRefresh,
      setPurchase,
    });
    const { getByPlaceholderText, getByText, navigation } = utils;

    await waitFor(() => expect(SavingsDataAccess.getDineroSaving).toBeCalled());

    fireEvent.changeText(getByPlaceholderText('¿CUÁNTO CUESTA? '), '500');
    pressCalculatorButton(utils);

    await waitFor(() => expect(getByText('USAR SUGERIDO')).toBeTruthy());
    fireEvent.press(getByText('USAR SUGERIDO'));

    await waitFor(() => expect(SavingsDataAccess.applySavingChanges).toBeCalled());
    expect(setPurchase).toBeCalledWith(true);
    expect(forceRefresh).toBeCalled();
    expect(navigation.navigate).toBeCalledWith(SCREEN_NAME.HOME);
    // The screen refetches the savings money as `isLoading` settles back to
    // false; wait for it so the effect doesn't leak into the next test.
    await waitFor(() => expect(SavingsDataAccess.getDineroSaving.mock.calls.length).toBeGreaterThan(1));
  });

  it('Should navigate to SavingsManualPayment when ELEGIR YO is pressed', async () => {
    const setTotalPaymentSavings = jest.fn();
    const utils = render(
      SavingsBuy,
      { totalMoneySavings: 1000 },
      undefined,
      undefined,
      undefined,
      undefined,
      { setTotalPaymentSavings },
    );
    const { getByPlaceholderText, getByText, navigation } = utils;

    await waitFor(() => expect(SavingsDataAccess.getDineroSaving).toBeCalled());

    fireEvent.changeText(getByPlaceholderText('¿CUÁNTO CUESTA? '), '500');
    pressCalculatorButton(utils);

    await waitFor(() => expect(getByText('ELEGIR YO')).toBeTruthy());
    fireEvent.press(getByText('ELEGIR YO'));

    expect(setTotalPaymentSavings).toBeCalledWith(500);
    expect(navigation.navigate).toBeCalledWith(SCREEN_NAME.SAVINGS_MANUAL_PAYMENT);
  });
});
