import { render, fireEvent, waitFor } from '../../../../../utils/test-utils';

import AddRemoveSavings from '../AddRemoveSavings';
import * as SavingsDataAccess from '../../../../../dataAccess/Savings';
import { SCREEN_NAME } from '../../../../../constants';

jest.mock('../../../../../db/client');

describe('Should render AddRemoveSavings screen', () => {
  beforeEach(() => {
    jest.spyOn(SavingsDataAccess, 'applySavingChanges').mockResolvedValue();
  });

  afterEach(() => {
    SavingsDataAccess.applySavingChanges.mockRestore();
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

    expect(SavingsDataAccess.applySavingChanges).not.toBeCalled();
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

    await waitFor(() => expect(SavingsDataAccess.applySavingChanges).toBeCalledWith(
      4,
      expect.objectContaining({ removed: expect.arrayContaining([{ money_id: 1, quantity: 1 }]) })
    ));
    await waitFor(() => expect(waitRefresh).toBeCalled());
    await waitFor(() => expect(navigation.navigate).toBeCalledWith(SCREEN_NAME.HOME));
  });
});
