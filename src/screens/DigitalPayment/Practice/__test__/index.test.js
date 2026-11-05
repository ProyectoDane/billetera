import React from 'react';
import { render as rtlRender } from '@testing-library/react-native';
import { NavigationContext } from '@react-navigation/native';

import { navigation as mockNavigation } from '../../../../utils/mockNavigation/mocks/navigation';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

// The native stack navigator has an environment
// bug in this Jest setup (crashes on a `color` package interop mismatch,
// unrelated to this app's code) whenever it actually renders. We only care
// about verifying that `PracticeNavigation` wires `PracticeProvider` around
// the stack and mounts the configured `initialRouteName` screen, so we
// replace the real stack navigator with a minimal fake that renders just the
// initial screen, sidestepping the broken Card rendering entirely.
jest.mock('@react-navigation/native-stack', () => {
  const ReactActual = require('react');
  const createNativeStackNavigator = () => {
    const Navigator = ({ children, initialRouteName }) => {
      const screens = ReactActual.Children.toArray(children);
      const initialScreen =
        screens.find((screen) => screen.props.name === initialRouteName) || screens[0];
      const ScreenComponent = initialScreen.props.component;
      return (
        <ScreenComponent
          navigation={{
            navigate: jest.fn(),
            goBack: jest.fn(),
            replace: jest.fn(),
            popToTop: jest.fn(),
          }}
          route={{ params: initialScreen.props.initialParams }}
        />
      );
    };
    const Screen = () => null;
    return { Navigator, Screen };
  };
  return { ...jest.requireActual('@react-navigation/native-stack'), createNativeStackNavigator };
});

// eslint-disable-next-line import/first
import PracticeNavigation from '../index';

describe('Should render PracticeNavigation', () => {
  it('Should render without crashing, starting on MethodSelection', () => {
    const { getByText } = rtlRender(
      <NavigationContext.Provider value={mockNavigation}>
        <PracticeNavigation />
      </NavigationContext.Provider>,
    );

    // MethodSelection is the initialRouteName, so its content should show up.
    expect(getByText(/ingresar a la app/i)).toBeTruthy();
    expect(getByText(/seleccioná el método/i)).toBeTruthy();
  });
});
