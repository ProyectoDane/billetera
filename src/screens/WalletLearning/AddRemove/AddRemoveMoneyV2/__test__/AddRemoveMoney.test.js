import { render, fireEvent } from '../../../../../utils/test-utils';

import AddRemoveMoney from '../AddRemoveMoney';

const buildMoney = () => [
  { id: 1, image: 'bill1', amount: 100, quantity: 2 },
  { id: 2, image: 'bill2', amount: 200, quantity: 0 },
];

describe('AddRemoveMoney', () => {
  it('should render every money item when not in payment mode', () => {
    const { getByTestId } = render(
      AddRemoveMoney,
      undefined,
      undefined,
      {
        money: buildMoney(),
        setActual: jest.fn(),
        setTotal: jest.fn(),
      },
    );

    expect(getByTestId('money-item-add-bill1')).toBeTruthy();
    // Non-payment mode shows items even with quantity 0.
    expect(getByTestId('money-item-add-bill2')).toBeTruthy();
  });

  it('should show the empty state when there is no money to display', () => {
    const { getByText } = render(
      AddRemoveMoney,
      undefined,
      undefined,
      {
        money: [],
        setActual: jest.fn(),
        setTotal: jest.fn(),
        kind: 'bills',
      },
    );

    expect(getByText('NO TENES BILLETES')).toBeTruthy();
  });

  it('should show the empty state with "MONEDAS" label for coins kind', () => {
    const { getByText } = render(
      AddRemoveMoney,
      undefined,
      undefined,
      {
        money: [],
        setActual: jest.fn(),
        setTotal: jest.fn(),
        kind: 'coins',
      },
    );

    expect(getByText('NO TENES MONEDAS')).toBeTruthy();
  });

  it('should filter out zero-quantity items when isPayment is true', () => {
    const { getByTestId, queryByTestId } = render(
      AddRemoveMoney,
      undefined,
      undefined,
      {
        money: buildMoney(),
        setActual: jest.fn(),
        setTotal: jest.fn(),
        isPayment: true,
      },
    );

    expect(getByTestId('money-item-add-bill1')).toBeTruthy();
    // bill2 has quantity 0, filtered out in payment mode.
    expect(queryByTestId('money-item-add-bill2')).toBeNull();
  });

  it('should increase quantity, update actual money, and add to total on ADD press (non-payment)', () => {
    const setActual = jest.fn();
    const setTotal = jest.fn();
    const money = buildMoney();
    const { getByTestId } = render(
      AddRemoveMoney,
      undefined,
      undefined,
      { money, setActual, setTotal },
    );

    fireEvent.press(getByTestId('money-item-add-bill1'));

    expect(setTotal).toHaveBeenCalled();
    const totalUpdater = setTotal.mock.calls[0][0];
    expect(totalUpdater(300)).toBe(400); // +100 (amount)

    expect(setActual).toHaveBeenCalled();
    const actualUpdater = setActual.mock.calls[0][0];
    const updated = actualUpdater(money);
    expect(updated.find((i) => i.image === 'bill1').quantity).toBe(3);
  });

  it('should decrease quantity, update actual money, and subtract from total on SUB press (non-payment)', () => {
    const setActual = jest.fn();
    const setTotal = jest.fn();
    const money = buildMoney();
    const { getByTestId } = render(
      AddRemoveMoney,
      undefined,
      undefined,
      { money, setActual, setTotal },
    );

    fireEvent.press(getByTestId('money-item-sub-bill1'));

    expect(setTotal).toHaveBeenCalled();
    const totalUpdater = setTotal.mock.calls[0][0];
    expect(totalUpdater(300)).toBe(200); // -100 (amount)

    expect(setActual).toHaveBeenCalled();
    const actualUpdater = setActual.mock.calls[0][0];
    const updated = actualUpdater(money);
    expect(updated.find((i) => i.image === 'bill1').quantity).toBe(1);
  });

  it('should invert quantity/total direction when isPayment is true (ADD removes from wallet)', () => {
    const setActual = jest.fn();
    const setTotal = jest.fn();
    const money = buildMoney();
    const { getByTestId } = render(
      AddRemoveMoney,
      undefined,
      undefined,
      { money, setActual, setTotal, isPayment: true },
    );

    fireEvent.press(getByTestId('money-item-add-bill1'));

    const totalUpdater = setTotal.mock.calls[0][0];
    expect(totalUpdater(300)).toBe(200); // -amount for payment mode

    const actualUpdater = setActual.mock.calls[0][0];
    const updated = actualUpdater(money);
    expect(updated.find((i) => i.image === 'bill1').quantity).toBe(1); // -1
  });

  it('should disable SUB button when moneyMap quantity is 0', () => {
    const { getByTestId } = render(
      AddRemoveMoney,
      undefined,
      undefined,
      {
        money: buildMoney(),
        setActual: jest.fn(),
        setTotal: jest.fn(),
      },
    );

    expect(getByTestId('money-item-sub-bill2').props.accessibilityState.disabled).toBe(true);
  });
});
