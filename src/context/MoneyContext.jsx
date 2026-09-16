import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

import getMoney from '../utils/functions/loadMoneyToContext';

export const WalletMoneyContext = createContext();
export const SavingsMoneyContext = createContext();
export const UserContext = createContext();
export const MoneyActionsContext = createContext();

const useRequired = (context, hook) => {
  const value = useContext(context);
  if (value === undefined) throw new Error(`${hook} must be used inside <MoneyProvider>`);
  return value;
};

export const useWalletMoney = () => useRequired(WalletMoneyContext, 'useWalletMoney');
export const useSavingsMoney = () => useRequired(SavingsMoneyContext, 'useSavingsMoney');
export const useUser = () => useRequired(UserContext, 'useUser');
export const useMoneyActions = () => useRequired(MoneyActionsContext, 'useMoneyActions');

export const MoneyProvider = ({ children }) => {
  const [actualBills, setActualBills] = useState([]);
  const [actualCoins, setActualCoins] = useState([]);
  const [totalMoneyWallet, setTotalMoneyWallet] = useState(0);
  const [actualMoneyWallet, setActualMoneyWallet] = useState(0);
  const [initialBillsMoneyWallet, setInitialBillsMoneyWallet] = useState([]);
  const [actualBillsMoneyWallet, setActualBillsMoneyWallet] = useState([]);
  const [initialCoinsMoneyWallet, setInitialCoinsMoneyWallet] = useState([]);
  const [actualCoinsMoneyWallet, setActualCoinsMoneyWallet] = useState([]);

  const [actualBillsSavings, setActualBillsSavings] = useState([]);
  const [actualCoinsSavings, setActualCoinsSavings] = useState([]);
  const [totalMoneySavings, setTotalMoneySavings] = useState(0);
  const [actualMoneySavings, setActualMoneySavings] = useState(0);
  const [initialBillsMoneySavings, setInitialBillsMoneySavings] = useState([]);
  const [actualBillsMoneySavings, setActualBillsMoneySavings] = useState([]);
  const [initialCoinsMoneySavings, setInitialCoinsMoneySavings] = useState([]);
  const [actualCoinsMoneySavings, setActualCoinsMoneySavings] = useState([]);

  const [currentUser, setCurrentUser] = useState({});
  const [hasPurchase, setPurchase] = useState(false);

  // Actions read the current user through a ref so their identity never changes
  // and screens that only trigger a reload do not re-render on data updates.
  const currentUserIdRef = useRef();
  useEffect(() => {
    currentUserIdRef.current = currentUser?.id;
  }, [currentUser?.id]);

  const applyMoney = useCallback((snapshot) => {
    const {
      totalBilletesWallet,
      totalCoinsWallet,
      totalWallet,
      totalBilletesSavings,
      totalCoinsSavings,
      totalSavings,
    } = snapshot;

    setInitialBillsMoneyWallet(totalBilletesWallet);
    setActualBillsMoneyWallet(totalBilletesWallet);
    setInitialCoinsMoneyWallet(totalCoinsWallet);
    setActualCoinsMoneyWallet(totalCoinsWallet);
    setTotalMoneyWallet(totalWallet);
    setActualMoneyWallet(totalWallet);
    setActualBills(totalBilletesWallet);
    setActualCoins(totalCoinsWallet);

    setInitialBillsMoneySavings(totalBilletesSavings);
    setActualBillsMoneySavings(totalBilletesSavings);
    setInitialCoinsMoneySavings(totalCoinsSavings);
    setActualCoinsMoneySavings(totalCoinsSavings);
    setTotalMoneySavings(totalSavings);
    setActualMoneySavings(totalSavings);
    setActualBillsSavings(totalBilletesSavings);
    setActualCoinsSavings(totalCoinsSavings);
  }, []);

  const reloadMoney = useCallback(
    async (userId) => {
      if (!userId) return;
      applyMoney(await getMoney(userId));
    },
    [applyMoney]
  );

  const waitRefresh = useCallback(() => reloadMoney(currentUserIdRef.current), [reloadMoney]);

  const forceRefresh = useCallback(() => {
    reloadMoney(currentUserIdRef.current);
  }, [reloadMoney]);

  const wallet = useMemo(
    () => ({
      actualBills,
      setActualBills,
      actualCoins,
      setActualCoins,
      totalMoneyWallet,
      setTotalMoneyWallet,
      actualMoneyWallet,
      setActualMoneyWallet,
      initialBillsMoneyWallet,
      setInitialBillsMoneyWallet,
      actualBillsMoneyWallet,
      setActualBillsMoneyWallet,
      initialCoinsMoneyWallet,
      setInitialCoinsMoneyWallet,
      actualCoinsMoneyWallet,
      setActualCoinsMoneyWallet,
    }),
    [
      actualBills,
      actualCoins,
      totalMoneyWallet,
      actualMoneyWallet,
      initialBillsMoneyWallet,
      actualBillsMoneyWallet,
      initialCoinsMoneyWallet,
      actualCoinsMoneyWallet,
    ]
  );

  const savings = useMemo(
    () => ({
      actualBillsSavings,
      setActualBillsSavings,
      actualCoinsSavings,
      setActualCoinsSavings,
      totalMoneySavings,
      setTotalMoneySavings,
      actualMoneySavings,
      setActualMoneySavings,
      initialBillsMoneySavings,
      setInitialBillsMoneySavings,
      actualBillsMoneySavings,
      setActualBillsMoneySavings,
      initialCoinsMoneySavings,
      setInitialCoinsMoneySavings,
      actualCoinsMoneySavings,
      setActualCoinsMoneySavings,
    }),
    [
      actualBillsSavings,
      actualCoinsSavings,
      totalMoneySavings,
      actualMoneySavings,
      initialBillsMoneySavings,
      actualBillsMoneySavings,
      initialCoinsMoneySavings,
      actualCoinsMoneySavings,
    ]
  );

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
