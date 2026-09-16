import React, {useCallback, useContext, useEffect, useState} from 'react';
import {View} from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import AppNavigation from './src/navigation/AppNavigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {initialization} from './src/db/client';
import {AddRemoveContext} from './src/screens/WalletLearning/AddRemove/AddRemoveContext';
import {getUser} from './src/dataAccess/User';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync().catch(() => {});

const INIT_USER_ID = 1;

const Root = () => {
  const {currentUser, setCurrentUser, reloadMoney} = useContext(AddRemoveContext);
  const [appIsReady, setAppIsReady] = useState(false);
  const currentUserId = currentUser?.id;

  useEffect(() => {
    initialization()
      .then(() => getUser(INIT_USER_ID))
      .then(setCurrentUser)
      .catch((err) => {
        console.warn(err);
        setAppIsReady(true);
      });
  }, [setCurrentUser]);

  useEffect(() => {
    if (currentUserId === undefined) return;
    reloadMoney(currentUserId).finally(() => setAppIsReady(true));
  }, [currentUserId, reloadMoney]);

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
      </View>
    </SafeAreaProvider>
  );
};

export default Root;
