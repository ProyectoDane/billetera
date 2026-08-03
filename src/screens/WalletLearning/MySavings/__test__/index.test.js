import { render } from '../../../../utils/test-utils';

import MySavings from '../index';

describe('Should render MySavings screen', () => {
  it('Should render the total savings amount', () => {
    const { getByText } = render(MySavings, { totalMoneySavings: 1500 });

    expect(getByText('En ahorros')).toBeTruthy();
    expect(getByText(/1500/)).toBeTruthy();
  });

  it('Should render bills and coins totals when there is money with quantity', () => {
    const bills = [{ id: 1, amount: 100, quantity: 2 }];
    const coins = [{ id: 2, amount: 5, quantity: 3 }];
    const { getByText, getAllByText } = render(MySavings, {
      initialBillsMoneySavings: bills,
      initialCoinsMoneySavings: coins,
    });

    expect(getByText('Billetes')).toBeTruthy();
    expect(getByText('Monedas')).toBeTruthy();
    expect(getAllByText(/200/).length).toBeGreaterThan(0);
    expect(getAllByText(/15/).length).toBeGreaterThan(0);
  });

  it('Should render zero totals when there is no money with quantity', () => {
    const bills = [{ id: 1, amount: 100, quantity: 0 }];
    const { getAllByText } = render(MySavings, {
      initialBillsMoneySavings: bills,
      initialCoinsMoneySavings: [],
    });

    expect(getAllByText('$0').length).toBeGreaterThan(0);
  });
});
