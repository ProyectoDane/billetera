import { render, fireEvent, waitFor } from '../../../../../utils/test-utils';

import AddRemoveSavings from '../AddRemoveSavings';
import * as SavingsDataAccess from '../../../../../dataAccess/Savings';
import { SCREEN_NAME } from '../../../../../constants';

describe('Should render AddRemoveSavings screen', () => {
  beforeEach(() => {
    jest.spyOn(SavingsDataAccess, 'insertMoneyToSaving').mockResolvedValue();
    jest.spyOn(SavingsDataAccess, 'deleteMoneySaving').mockResolvedValue();
  });

  afterEach(() => {
    SavingsDataAccess.insertMoneyToSaving.mockRestore();
    SavingsDataAccess.deleteMoneySaving.mockRestore();
  });

  it('Should render the "MIS AHORROS" title', () => {
    const { getByText } = render(AddRemoveSavings, {
      totalMoneySavings: 500,
      initialBillsMoneySavings: [],
      initialCoinsMoneySavings: [],
      actualBillsSavings: [],
      actualCoinsSavings: [],
    });

    expect(getByText('MIS AHORROS')).toBeTruthy();
  });

  it('Should disable GUARDAR when the actual and initial money match', () => {
    const bills = [{ id: 1, image: 'bill1', amount: 100, quantity: 2 }];
    const { getByText } = render(AddRemoveSavings, {
      totalMoneySavings: 200,
      initialBillsMoneySavings: bills,
      initialCoinsMoneySavings: [],
      actualBillsSavings: bills,
      actualCoinsSavings: [],
    });

    fireEvent.press(getByText('GUARDAR'));

    expect(SavingsDataAccess.insertMoneyToSaving).not.toBeCalled();
    expect(SavingsDataAccess.deleteMoneySaving).not.toBeCalled();
  });

  it('Should save the removed money and navigate Home when GUARDAR is pressed with unsaved changes', async () => {
    const initialBills = [{ id: 1, image: 'bill1', amount: 100, quantity: 2 }];
    const actualBills = [{ id: 1, image: 'bill1', amount: 100, quantity: 1 }];
    const waitRefresh = jest.fn().mockResolvedValue();
    const { getByText, navigation } = render(AddRemoveSavings, {
      currentUser: { id: 4 },
      totalMoneySavings: 200,
      initialBillsMoneySavings: initialBills,
      initialCoinsMoneySavings: [],
      actualBillsSavings: actualBills,
      actualCoinsSavings: [],
      waitRefresh,
    });

    fireEvent.press(getByText('GUARDAR'));

    await waitFor(() => expect(SavingsDataAccess.deleteMoneySaving).toBeCalledWith(4, 1, 1));
    expect(waitRefresh).toBeCalled();
    expect(navigation.navigate).toBeCalledWith(SCREEN_NAME.HOME);
  });
});
