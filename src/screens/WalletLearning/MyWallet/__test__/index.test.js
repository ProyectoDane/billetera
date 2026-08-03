import { render } from '../../../../utils/test-utils';

import MyWallet from '../index';

describe('Should render MyWallet screen', () => {
  it('Should render the total wallet amount', () => {
    const { getByText } = render(MyWallet, { totalMoneyWallet: 1000 });

    expect(getByText('En billetera')).toBeTruthy();
    expect(getByText(/1000/)).toBeTruthy();
  });

  it('Should render bills and coins totals when there is money with quantity', () => {
    const bills = [{ id: 1, amount: 100, quantity: 2 }];
    const coins = [{ id: 2, amount: 5, quantity: 3 }];
    const { getByText, getAllByText } = render(MyWallet, {
      initialBillsMoneyWallet: bills,
      initialCoinsMoneyWallet: coins,
    });

    expect(getByText('Billetes')).toBeTruthy();
    expect(getByText('Monedas')).toBeTruthy();
    // 100*2 = 200 in bills, 5*3 = 15 in coins
    expect(getAllByText(/200/).length).toBeGreaterThan(0);
    expect(getAllByText(/15/).length).toBeGreaterThan(0);
  });

  it('Should render zero totals when there is no money with quantity', () => {
    const bills = [{ id: 1, amount: 100, quantity: 0 }];
    const { getAllByText } = render(MyWallet, {
      initialBillsMoneyWallet: bills,
      initialCoinsMoneyWallet: [],
    });

    expect(getAllByText('$0').length).toBeGreaterThan(0);
  });
});
