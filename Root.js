import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigation from './src/navigation/AppNavigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { initialization } from './src/db/client';
import { getUser } from './src/dataAccess/User';
import { useUser, useMoneyActions } from './src/context/MoneyContext';
import { layout } from './src/theme';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync().catch(() => {});

const INIT_USER_ID = 1;

const Root = () => {
  const { currentUser, setCurrentUser } = useUser();
  const { reloadMoney } = useMoneyActions();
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
      <View style={layout.fill} onLayout={onLayoutRootView}>
        <GestureHandlerRootView style={layout.fill}>
          <AppNavigation />
        </GestureHandlerRootView>
      </View>
    </SafeAreaProvider>
  );
};

export default Root;
