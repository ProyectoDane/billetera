import React from 'react';
import { createStackNavigator } from 'expo-router/build/react-navigation/stack';

import { PracticeProvider } from './PracticeContext';
import MethodSelection from '../MethodSelection';
import PinEntry from '../PinEntry';
import PatternEntry from '../PatternEntry';
import FingerprintLogin from '../FingerprintLogin';
import FaceIdLogin from '../FaceIdLogin';
import PracticeResult from '../PracticeResult';

const PracticeStack = createStackNavigator();

const forFade = ({ current }) => ({
  cardStyle: {
    opacity: current.progress,
  },
});

/**
 * Stack anidado para el flujo "Quiero practicar" (Ingresar a la app).
 *
 * Envuelve las pantallas en un `PracticeProvider` efímero: el PIN/Patrón que
 * el usuario define solo vive en memoria mientras este stack está montado y
 * se pierde al salir del flujo completo (ver `PracticeContext`).
 */
const PracticeNavigation = () => (
  <PracticeProvider>
    <PracticeStack.Navigator
      initialRouteName="MethodSelection"
      screenOptions={{
        headerShown: false,
        cardStyleInterpolator: forFade,
      }}
    >
      <PracticeStack.Screen
        name="MethodSelection"
        component={MethodSelection}
        initialParams={{ practiceMode: true }}
      />
      <PracticeStack.Screen name="PinEntry" component={PinEntry} />
      <PracticeStack.Screen name="PatternEntry" component={PatternEntry} />
      <PracticeStack.Screen name="FingerprintLogin" component={FingerprintLogin} />
      <PracticeStack.Screen name="FaceIdLogin" component={FaceIdLogin} />
      <PracticeStack.Screen name="PracticeResult" component={PracticeResult} />
    </PracticeStack.Navigator>
  </PracticeProvider>
);

export default PracticeNavigation;
