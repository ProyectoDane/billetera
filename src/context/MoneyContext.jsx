import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

import getMoney from '../utils/functions/loadMoneyToContext';
import { HOLDINGS } from '../dataAccess/holdings';

export const WalletMoneyContext = createContext();
export const SavingsMoneyContext = createContext();
export const UserContext = createContext();
export const MoneyActionsContext = createContext();

export const EMPTY_HOLDINGS = { bills: [], coins: [], total: 0 };

const useRequired = (context, hook) => {
  const value = useContext(context);
  if (value === undefined) throw new Error(`${hook} must be used inside <MoneyProvider>`);
  return value;
};

export const useHoldings = (kind) =>
  useRequired(kind === HOLDINGS.SAVINGS ? SavingsMoneyContext : WalletMoneyContext, 'useHoldings');
export const useWalletMoney = () => useRequired(WalletMoneyContext, 'useWalletMoney');
export const useSavingsMoney = () => useRequired(SavingsMoneyContext, 'useSavingsMoney');
export const useUser = () => useRequired(UserContext, 'useUser');
export const useMoneyActions = () => useRequired(MoneyActionsContext, 'useMoneyActions');

export const MoneyProvider = ({ children }) => {
  const [wallet, setWallet] = useState(EMPTY_HOLDINGS);
  const [savings, setSavings] = useState(EMPTY_HOLDINGS);
  const [currentUser, setCurrentUser] = useState({});
  const [hasPurchase, setPurchase] = useState(false);

  const currentUserIdRef = useRef();
  useEffect(() => {
    currentUserIdRef.current = currentUser?.id;
  }, [currentUser?.id]);

  const reloadMoney = useCallback(async (userId) => {
    if (!userId) return;
    const snapshot = await getMoney(userId);
    setWallet(snapshot.wallet);
    setSavings(snapshot.savings);
  }, []);

  const waitRefresh = useCallback(() => reloadMoney(currentUserIdRef.current), [reloadMoney]);

  const forceRefresh = useCallback(() => {
    reloadMoney(currentUserIdRef.current);
  }, [reloadMoney]);

  const user = useMemo(
    () => ({ currentUser, setCurrentUser, hasPurchase, setPurchase }),
    [currentUser, hasPurchase]
  );

  const actions = useMemo(
    () => ({ reloadMoney, forceRefresh, waitRefresh }),
    [reloadMoney, forceRefresh, waitRefresh]
  );

  return (
    <MoneyActionsContext.Provider value={actions}>
      <UserContext.Provider value={user}>
        <WalletMoneyContext.Provider value={wallet}>
          <SavingsMoneyContext.Provider value={savings}>{children}</SavingsMoneyContext.Provider>
        </WalletMoneyContext.Provider>
      </UserContext.Provider>
    </MoneyActionsContext.Provider>
  );
};
