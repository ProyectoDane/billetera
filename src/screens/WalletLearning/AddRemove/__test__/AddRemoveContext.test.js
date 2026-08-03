import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import { AddRemoveContext, AddRemoveProvider } from '../AddRemoveContext';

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
    expect(result.current.appRefresh).toBeNull();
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

  it('forceRefresh sets appRefresh to a Date instance', () => {
    const { result } = setup();

    expect(result.current.appRefresh).toBeNull();
    act(() => result.current.forceRefresh());
    expect(result.current.appRefresh).toBeInstanceOf(Date);
  });

  it('wait resolves after the given delay using fake timers', async () => {
    jest.useFakeTimers();
    const { result } = setup();

    let resolved = false;
    let waitPromise;
    act(() => {
      waitPromise = result.current.wait(1000).then(() => {
        resolved = true;
      });
    });

    expect(resolved).toBe(false);

    await act(async () => {
      jest.advanceTimersByTime(1000);
      await waitPromise;
    });

    expect(resolved).toBe(true);
    jest.useRealTimers();
  });

  it('wait defaults to 1000ms when no argument is given', async () => {
    jest.useFakeTimers();
    const { result } = setup();

    let resolved = false;
    let waitPromise;
    act(() => {
      waitPromise = result.current.wait().then(() => {
        resolved = true;
      });
    });

    await act(async () => {
      jest.advanceTimersByTime(999);
    });
    expect(resolved).toBe(false);

    await act(async () => {
      jest.advanceTimersByTime(1);
      await waitPromise;
    });
    expect(resolved).toBe(true);
    jest.useRealTimers();
  });

  it('waitRefresh calls forceRefresh (sets appRefresh) then resolves after waiting', async () => {
    jest.useFakeTimers();
    const { result } = setup();

    expect(result.current.appRefresh).toBeNull();

    let resolved = false;
    let refreshPromise;
    act(() => {
      refreshPromise = result.current.waitRefresh().then(() => {
        resolved = true;
      });
    });

    expect(result.current.appRefresh).toBeInstanceOf(Date);
    expect(resolved).toBe(false);

    await act(async () => {
      jest.advanceTimersByTime(1000);
      await refreshPromise;
    });

    expect(resolved).toBe(true);
    jest.useRealTimers();
  });
});
