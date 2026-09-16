import React, { useCallback, useState, createContext } from 'react';

import getMoney from '../../../utils/functions/loadMoneyToContext';

export const AddRemoveContext = createContext();

export const AddRemoveProvider = ({ children }) => {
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

  const currentUserId = currentUser?.id;

  const waitRefresh = useCallback(() => reloadMoney(currentUserId), [reloadMoney, currentUserId]);

  const forceRefresh = useCallback(() => {
    reloadMoney(currentUserId);
  }, [reloadMoney, currentUserId]);

  return (
    <AddRemoveContext.Provider
      value={{
        //Savings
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
        //Wallet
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

        //CurrentUser
        currentUser,
        setCurrentUser,

        //purchase
        hasPurchase,
        setPurchase,

        reloadMoney,
        forceRefresh,
        waitRefresh,
      }}>
      {children}
    </AddRemoveContext.Provider>
  );
};
