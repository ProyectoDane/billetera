import { render, fireEvent, waitFor } from '../../../../../utils/test-utils';

import AddRemoveWallet from '../AddRemoveWallet';
import * as WalletDataAccess from '../../../../../dataAccess/Wallet';
import { SCREEN_NAME } from '../../../../../constants';

jest.mock('../../../../../db/client');

describe('Should render AddRemoveWallet screen', () => {
  beforeEach(() => {
    jest.spyOn(WalletDataAccess, 'applyWalletChanges').mockResolvedValue();
  });

  afterEach(() => {
    WalletDataAccess.applyWalletChanges.mockRestore();
  });

  it('Should render the "MI BILLETERA" title', () => {
    const { getByText } = render(AddRemoveWallet, {
      totalMoneyWallet: 500,
      initialBillsMoneyWallet: [],
      initialCoinsMoneyWallet: [],
      actualBillsMoneyWallet: [],
      actualCoinsMoneyWallet: [],
    });

    expect(getByText('MI BILLETERA')).toBeTruthy();
  });

  it('Should disable GUARDAR when the actual and initial money match', () => {
    const bills = [{ id: 1, image: 'bill1', amount: 100, quantity: 2 }];
    const { getByText } = render(AddRemoveWallet, {
      totalMoneyWallet: 200,
      initialBillsMoneyWallet: bills,
      initialCoinsMoneyWallet: [],
      actualBillsMoneyWallet: bills,
      actualCoinsMoneyWallet: [],
    });

    fireEvent.press(getByText('GUARDAR'));

    expect(WalletDataAccess.applyWalletChanges).not.toBeCalled();
  });

  it('Should save the added/removed money and navigate Home when GUARDAR is pressed with unsaved changes', async () => {
    const initialBills = [{ id: 1, image: 'bill1', amount: 100, quantity: 2 }];
    const actualBills = [{ id: 1, image: 'bill1', amount: 100, quantity: 3 }];
    const waitRefresh = jest.fn().mockResolvedValue();
    const { getByText, navigation } = render(AddRemoveWallet, {
      currentUser: { id: 9 },
      totalMoneyWallet: 200,
      initialBillsMoneyWallet: initialBills,
      initialCoinsMoneyWallet: [],
      actualBillsMoneyWallet: actualBills,
      actualCoinsMoneyWallet: [],
      waitRefresh,
    });

    fireEvent.press(getByText('GUARDAR'));

    await waitFor(() => expect(WalletDataAccess.applyWalletChanges).toBeCalledWith(
      9,
      expect.objectContaining({ added: expect.arrayContaining([{ money_id: 1, quantity: 1 }]) })
    ));
    await waitFor(() => expect(waitRefresh).toBeCalled());
    await waitFor(() => expect(navigation.navigate).toBeCalledWith(SCREEN_NAME.HOME));
  });
});
