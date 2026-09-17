import { render, fireEvent, waitFor } from '../../../../../utils/test-utils';
import { alertNotification } from '../../../../../utils/functions/alertNotification';
import * as utils from '../../utils';

import SavingsManualPayment from '../SavingsManualPayment';

jest.mock('../../../../../utils/functions/alertNotification', () => ({
  alertNotification: jest.fn(),
}));

const currentUser = { id: 42 };

const baseAddRemoveOverrides = {
  actualBillsSavings: [{ id: 1, image: 'bill1', amount: 100, quantity: 1 }],
  actualCoinsSavings: [{ id: 2, image: 'coin1', amount: 5, quantity: 1 }],
  totalMoneySavings: 300,
  initialBillsMoneySavings: [{ id: 1, image: 'bill1', amount: 100, quantity: 2 }],
  initialCoinsMoneySavings: [{ id: 2, image: 'coin1', amount: 5, quantity: 2 }],
  currentUser,
  waitRefresh: jest.fn().mockResolvedValue(),
};

const setup = (manualPaymentOverrides = {}) =>
  render(
    SavingsManualPayment,
    baseAddRemoveOverrides,
    undefined,
    undefined,
    { dispatch: jest.fn() },
    undefined,
    { totalPaymentSavings: 0, setTotalPaymentSavings: jest.fn(), ...manualPaymentOverrides },
  );

describe('SavingsManualPayment screen', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render the ManualPayment UI with the savings total', () => {
    const { getByText } = setup();

    expect(getByText('TOTAL')).toBeTruthy();
  });

  it('should save, refresh, and show a success toast when the change is exact', async () => {
    const innerSaveSpy = jest.spyOn(utils, 'innerSaveManualPaymentSavings').mockResolvedValue();
    const { getByText, navigation } = setup({ totalPaymentSavings: 0 });

    fireEvent.press(getByText('CONFIRMAR'));

    await waitFor(() => expect(innerSaveSpy).toHaveBeenCalledWith(
      currentUser.id,
      baseAddRemoveOverrides.initialCoinsMoneySavings,
      baseAddRemoveOverrides.actualCoinsSavings,
      baseAddRemoveOverrides.initialBillsMoneySavings,
      baseAddRemoveOverrides.actualBillsSavings,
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

  it('should show an informational toast about the remaining change when totalPaymentSavings is not zero', async () => {
    const innerSaveSpy = jest.spyOn(utils, 'innerSaveManualPaymentSavings').mockResolvedValue();
    const { getByText } = setup({ totalPaymentSavings: -25 });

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
