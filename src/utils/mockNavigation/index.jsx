// Vendor
import { NavigationContext } from 'expo-router/react-navigation';
import React from 'react';

// Internal
import { getPropsWithNavigation } from './helpers';

export const getWithMockNavigation = ({
  Component,
  props,
  params,
  customNavigationProps,
  route,
}) => {
  const propsWithNavigation = getPropsWithNavigation(
    params,
    props,
    customNavigationProps,
    route,
  );

  return {
    ui: (
      <NavigationContext.Provider value={propsWithNavigation.navigation}>
        <Component {...propsWithNavigation} />
      </NavigationContext.Provider>
    ),
    props: propsWithNavigation,
  };
};
