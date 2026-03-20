import React, {useCallback, useContext, useEffect, useState} from 'react';
import {View} from 'react-native';
import FlashMessage from 'react-native-flash-message';
import * as SplashScreen from 'expo-splash-screen';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import AppNavigation from './src/navigation/AppNavigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {initialization} from './src/db/queries';
import {AddRemoveContext} from './src/screens/WalletLearning/AddRemove/AddRemoveContext';
import getMoney from './src/utils/functions/loadMoneyToContext';
import {getUser} from './src/dataAccess/User';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();
const INIT_USER_ID = 1;

const Root = () => {
  const {
    currentUser,
    appRefresh,
    setCurrentUser,
    setInitialBillsMoneyWallet,
    setActualBillsMoneyWallet,
    setInitialCoinsMoneyWallet,
    setActualCoinsMoneyWallet,
    setTotalMoneyWallet,
    setActualMoneyWallet,
    setActualBills,
    setActualCoins,
    setInitialBillsMoneySavings,
    setActualBillsMoneySavings,
    setInitialCoinsMoneySavings,
    setActualCoinsMoneySavings,
    setTotalMoneySavings,
    setActualMoneySavings,
    setActualBillsSavings,
    setActualCoinsSavings
  } = useContext(AddRemoveContext);
  const [appIsReady, setAppIsReady] = useState(false);
  const currentUserId = currentUser?.id;
  const forceRefresh = appRefresh;

  useEffect(() => {
    if (currentUser?.id) {
      getMoney(currentUser.id).then(({
        totalBilletesWallet,
        totalCoinsWallet,
        totalWallet,
        totalBilletesSavings,
        totalCoinsSavings,
        totalSavings
      })=> {
        // Wallet
        setInitialBillsMoneyWallet(totalBilletesWallet); //El ultimo estado recuperado de la BD
        setActualBillsMoneyWallet(totalBilletesWallet); //Sujeto a cambios por la UI
        setInitialCoinsMoneyWallet(totalCoinsWallet); //El ultimo estado recuperado de la BD
        setActualCoinsMoneyWallet(totalCoinsWallet); //Sujeto a cambios por la UI
        setTotalMoneyWallet(totalWallet);
        setActualMoneyWallet(totalWallet);
        setActualBills(totalBilletesWallet); //copia para usar en la UI
        setActualCoins(totalCoinsWallet); //copia para usar en la UI
        // Savings
        setInitialBillsMoneySavings(totalBilletesSavings); //El ultimo estado recuperado de la BD
        setActualBillsMoneySavings(totalBilletesSavings); //Sujeto a cambios por la UI
        setInitialCoinsMoneySavings(totalCoinsSavings); //El ultimo estado recuperado de la BD
        setActualCoinsMoneySavings(totalCoinsSavings); //Sujeto a cambios por la UI
        setTotalMoneySavings(totalSavings);
        setActualMoneySavings(totalSavings);
        setActualBillsSavings(totalBilletesSavings); //copia para usar en la UI
        setActualCoinsSavings(totalCoinsSavings); //copia para usar en la UI

       });
    }
  }, [currentUser, currentUserId, forceRefresh]);

  useEffect(() => {
    async function firstLoad() {
      try {
        await initialization();
        const user = await getUser(INIT_USER_ID);
        console.log(`load user to context ${user.name}`);
        setCurrentUser(user);
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    firstLoad().then();
  }, []);


  const onLayoutRootView = useCallback(() => {
    SplashScreen.hideAsync();
  }, []);

  if (!appIsReady) return null;
  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <AppNavigation />
        </GestureHandlerRootView>
        <FlashMessage position="top" />
      </View>
    </SafeAreaProvider>
  );
};

export default Root;
