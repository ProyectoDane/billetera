import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import { AddRemoveContext, AddRemoveProvider } from '../AddRemoveContext';
import getMoney from '../../../../utils/functions/loadMoneyToContext';

jest.mock('../../../../utils/functions/loadMoneyToContext');

const SNAPSHOT = {
  totalBilletesWallet: [{ id: 1, quantity: 2 }],
  totalCoinsWallet: [{ id: 2, quantity: 5 }],
  totalWallet: 220,
  totalBilletesSavings: [{ id: 3, quantity: 1 }],
  totalCoinsSavings: [{ id: 4, quantity: 4 }],
  totalSavings: 140,
};

beforeEach(() => {
  getMoney.mockReset().mockResolvedValue(SNAPSHOT);
});

const wrapper = ({ children }) => <AddRemoveProvider>{children}</AddRemoveProvider>;

const setup = () => renderHook(() => React.useContext(AddRemoveContext), { wrapper });

describe('AddRemoveContext / AddRemoveProvider', () => {
  it('provides expected default values', () => {
    const { result } = setup();

    expect(result.current.actualBills).toEqual([]);
    expect(result.current.actualCoins).toEqual([]);
    expect(result.current.totalMoneyWallet).toBe(0);
    expect(result.current.actualMoneyWallet).toBe(0);
    expect(result.current.initialBillsMoneyWallet).toEqual([]);
    expect(result.current.actualBillsMoneyWallet).toEqual([]);
    expect(result.current.initialCoinsMoneyWallet).toEqual([]);
    expect(result.current.actualCoinsMoneyWallet).toEqual([]);

    expect(result.current.actualBillsSavings).toEqual([]);
    expect(result.current.actualCoinsSavings).toEqual([]);
    expect(result.current.totalMoneySavings).toBe(0);
    expect(result.current.actualMoneySavings).toBe(0);
    expect(result.current.initialBillsMoneySavings).toEqual([]);
    expect(result.current.actualBillsMoneySavings).toEqual([]);
    expect(result.current.initialCoinsMoneySavings).toEqual([]);
    expect(result.current.actualCoinsMoneySavings).toEqual([]);

    expect(result.current.currentUser).toEqual({});
    expect(result.current.hasPurchase).toBe(false);
  });

  it('setActualBills / setActualCoins update wallet money state', () => {
    const { result } = setup();

    act(() => result.current.setActualBills([{ id: 1, amount: 100 }]));
    expect(result.current.actualBills).toEqual([{ id: 1, amount: 100 }]);

    act(() => result.current.setActualCoins([{ id: 2, amount: 10 }]));
    expect(result.current.actualCoins).toEqual([{ id: 2, amount: 10 }]);
  });

  it('setTotalMoneyWallet / setActualMoneyWallet update wallet totals', () => {
    const { result } = setup();

    act(() => result.current.setTotalMoneyWallet(500));
    expect(result.current.totalMoneyWallet).toBe(500);

    act(() => result.current.setActualMoneyWallet(250));
    expect(result.current.actualMoneyWallet).toBe(250);
  });

  it('sets initial/actual bills and coins for wallet', () => {
    const { result } = setup();

    act(() => result.current.setInitialBillsMoneyWallet([{ id: 1 }]));
    expect(result.current.initialBillsMoneyWallet).toEqual([{ id: 1 }]);

    act(() => result.current.setActualBillsMoneyWallet([{ id: 2 }]));
    expect(result.current.actualBillsMoneyWallet).toEqual([{ id: 2 }]);

    act(() => result.current.setInitialCoinsMoneyWallet([{ id: 3 }]));
    expect(result.current.initialCoinsMoneyWallet).toEqual([{ id: 3 }]);

    act(() => result.current.setActualCoinsMoneyWallet([{ id: 4 }]));
    expect(result.current.actualCoinsMoneyWallet).toEqual([{ id: 4 }]);
  });

  it('setActualBillsSavings / setActualCoinsSavings update savings money state', () => {
    const { result } = setup();

    act(() => result.current.setActualBillsSavings([{ id: 1, amount: 100 }]));
    expect(result.current.actualBillsSavings).toEqual([{ id: 1, amount: 100 }]);

    act(() => result.current.setActualCoinsSavings([{ id: 2, amount: 10 }]));
    expect(result.current.actualCoinsSavings).toEqual([{ id: 2, amount: 10 }]);
  });

  it('setTotalMoneySavings / setActualMoneySavings update savings totals', () => {
    const { result } = setup();

    act(() => result.current.setTotalMoneySavings(1000));
    expect(result.current.totalMoneySavings).toBe(1000);

    act(() => result.current.setActualMoneySavings(750));
    expect(result.current.actualMoneySavings).toBe(750);
  });

  it('sets initial/actual bills and coins for savings', () => {
    const { result } = setup();

    act(() => result.current.setInitialBillsMoneySavings([{ id: 1 }]));
    expect(result.current.initialBillsMoneySavings).toEqual([{ id: 1 }]);

    act(() => result.current.setActualBillsMoneySavings([{ id: 2 }]));
    expect(result.current.actualBillsMoneySavings).toEqual([{ id: 2 }]);

    act(() => result.current.setInitialCoinsMoneySavings([{ id: 3 }]));
    expect(result.current.initialCoinsMoneySavings).toEqual([{ id: 3 }]);

    act(() => result.current.setActualCoinsMoneySavings([{ id: 4 }]));
    expect(result.current.actualCoinsMoneySavings).toEqual([{ id: 4 }]);
  });

  it('setCurrentUser updates the current user', () => {
    const { result } = setup();

    act(() => result.current.setCurrentUser({ id: 1, name: 'Juan' }));
    expect(result.current.currentUser).toEqual({ id: 1, name: 'Juan' });
  });

  it('setPurchase updates hasPurchase', () => {
    const { result } = setup();

    act(() => result.current.setPurchase(true));
    expect(result.current.hasPurchase).toBe(true);
  });

  it('reloadMoney pulls a snapshot and applies it to wallet and savings state', async () => {
    const { result } = setup();

    await act(async () => {
      await result.current.reloadMoney(1);
    });

    expect(getMoney).toHaveBeenCalledWith(1);
    expect(result.current.initialBillsMoneyWallet).toEqual(SNAPSHOT.totalBilletesWallet);
    expect(result.current.actualCoinsMoneyWallet).toEqual(SNAPSHOT.totalCoinsWallet);
    expect(result.current.totalMoneyWallet).toBe(220);
    expect(result.current.initialBillsMoneySavings).toEqual(SNAPSHOT.totalBilletesSavings);
    expect(result.current.totalMoneySavings).toBe(140);
  });

  it('reloadMoney does nothing without a user', async () => {
    const { result } = setup();

    await act(async () => {
      await result.current.reloadMoney(undefined);
    });

    expect(getMoney).not.toHaveBeenCalled();
  });

  it('waitRefresh resolves once the reload finished, with no artificial delay', async () => {
    const { result } = setup();

    act(() => result.current.setCurrentUser({ id: 7 }));

    await act(async () => {
      await result.current.waitRefresh();
    });

    expect(getMoney).toHaveBeenCalledWith(7);
    expect(result.current.totalMoneyWallet).toBe(220);
  });

  it('keeps reloadMoney identity stable so consumers do not refetch on every render', () => {
    const { result, rerender } = setup();
    const first = result.current.reloadMoney;

    rerender({});

    expect(result.current.reloadMoney).toBe(first);
  });
});
