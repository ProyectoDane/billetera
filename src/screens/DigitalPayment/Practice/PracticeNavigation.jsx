import React from 'react';
import { createStackNavigator } from 'expo-router/build/react-navigation/stack';

import { SCREEN_NAME } from '../../../constants';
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
      initialRouteName={SCREEN_NAME.METHOD_SELECTION}
      screenOptions={{
        headerShown: false,
        cardStyleInterpolator: forFade,
      }}
    >
      <PracticeStack.Screen
        name={SCREEN_NAME.METHOD_SELECTION}
        component={MethodSelection}
        initialParams={{ practiceMode: true }}
      />
      <PracticeStack.Screen name={SCREEN_NAME.PIN_ENTRY} component={PinEntry} />
      <PracticeStack.Screen name={SCREEN_NAME.PATTERN_ENTRY} component={PatternEntry} />
      <PracticeStack.Screen name={SCREEN_NAME.FINGERPRINT_LOGIN} component={FingerprintLogin} />
      <PracticeStack.Screen name={SCREEN_NAME.FACE_ID_LOGIN} component={FaceIdLogin} />
      <PracticeStack.Screen name={SCREEN_NAME.PRACTICE_RESULT} component={PracticeResult} />
    </PracticeStack.Navigator>
  </PracticeProvider>
);

export default PracticeNavigation;
