import React, { Profiler, useEffect } from 'react';
import { Text } from 'react-native';
import { act, render, renderHook } from '@testing-library/react-native';

import getMoney from '../../utils/functions/loadMoneyToContext';
import {
  EMPTY_HOLDINGS,
  MoneyProvider,
  useHoldings,
  useMoneyActions,
  useSavingsMoney,
  useUser,
  useWalletMoney,
} from '../MoneyContext';

jest.mock('../../utils/functions/loadMoneyToContext');

const SNAPSHOT = {
  wallet: { bills: [{ id: 1, quantity: 2 }], coins: [{ id: 2, quantity: 5 }], total: 220 },
  savings: { bills: [{ id: 3, quantity: 1 }], coins: [{ id: 4, quantity: 4 }], total: 140 },
};

const renders = { wallet: 0, savings: 0, user: 0, actions: 0 };
const api = {};

const countCommit = (id) => {
  renders[id] += 1;
};

const Probe = ({ name, hook }) => {
  const value = hook();
  useEffect(() => {
    api[name] = value;
  });
  return <Text>{name}</Text>;
};

const Watched = ({ name, hook }) => (
  <Profiler id={name} onRender={countCommit}>
    <Probe name={name} hook={hook} />
  </Profiler>
);

const mountAll = () =>
  render(
    <MoneyProvider>
      <Watched name="wallet" hook={useWalletMoney} />
      <Watched name="savings" hook={useSavingsMoney} />
      <Watched name="user" hook={useUser} />
      <Watched name="actions" hook={useMoneyActions} />
    </MoneyProvider>
  );

const snapshotRenders = () => ({ ...renders });
const delta = (before) =>
  Object.fromEntries(Object.keys(renders).map((k) => [k, renders[k] - before[k]]));

beforeEach(() => {
  for (const key of Object.keys(renders)) renders[key] = 0;
  getMoney.mockReset().mockResolvedValue(SNAPSHOT);
});

describe('MoneyProvider render isolation', () => {
  it('starts every holdings domain empty', () => {
    mountAll();

    expect(api.wallet).toBe(EMPTY_HOLDINGS);
    expect(api.savings).toBe(EMPTY_HOLDINGS);
  });

  it('a user change re-renders only user consumers, never the actions', () => {
    mountAll();
    const before = snapshotRenders();

    act(() => api.user.setCurrentUser({ id: 7, name: 'Juan' }));

    expect(delta(before)).toEqual({ wallet: 0, savings: 0, user: 1, actions: 0 });
  });

  it('reloadMoney touches both money domains in one committed render each', async () => {
    mountAll();
    const before = snapshotRenders();

    await act(async () => {
      await api.actions.reloadMoney(1);
    });

    expect(getMoney).toHaveBeenCalledWith(1);
    expect(delta(before)).toEqual({ wallet: 1, savings: 1, user: 0, actions: 0 });
    expect(api.wallet).toEqual(SNAPSHOT.wallet);
    expect(api.savings).toEqual(SNAPSHOT.savings);
  });

  it('keeps action identities stable across every kind of update', () => {
    mountAll();
    const first = api.actions;

    act(() => api.user.setCurrentUser({ id: 3 }));
    act(() => api.user.setPurchase(true));

    expect(api.actions.reloadMoney).toBe(first.reloadMoney);
    expect(api.actions.forceRefresh).toBe(first.forceRefresh);
    expect(api.actions.waitRefresh).toBe(first.waitRefresh);
  });

  it('waitRefresh reloads for the user that is current at call time', async () => {
    mountAll();
    act(() => api.user.setCurrentUser({ id: 42 }));

    await act(async () => {
      await api.actions.waitRefresh();
    });

    expect(getMoney).toHaveBeenCalledWith(42);
  });

  it('reloadMoney is a no-op without a user', async () => {
    mountAll();

    await act(async () => {
      await api.actions.reloadMoney(undefined);
    });

    expect(getMoney).not.toHaveBeenCalled();
  });
});

describe('useHoldings', () => {
  it('reads the wallet or the savings snapshot by kind', async () => {
    const { result } = renderHook(() => [useHoldings('wallet'), useHoldings('savings'), useMoneyActions()], {
      wrapper: MoneyProvider,
    });

    await act(async () => {
      await result.current[2].reloadMoney(1);
    });

    expect(result.current[0]).toEqual(SNAPSHOT.wallet);
    expect(result.current[1]).toEqual(SNAPSHOT.savings);
  });
});

describe('hooks outside the provider', () => {
  it.each([
    ['useWalletMoney', useWalletMoney],
    ['useSavingsMoney', useSavingsMoney],
    ['useUser', useUser],
    ['useMoneyActions', useMoneyActions],
  ])('%s throws a clear error', (name, hook) => {
    expect(() => renderHook(hook)).toThrow(`${name} must be used inside <MoneyProvider>`);
  });
});
