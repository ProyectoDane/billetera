import React from 'react';
import { Text } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import ErrorBoundary from '../ErrorBoundary';

jest.mock('expo-splash-screen', () => ({
  hideAsync: jest.fn().mockResolvedValue(undefined),
}));

const Bomb = ({ shouldThrow }) => {
  if (shouldThrow) {
    throw new Error('boom');
  }
  return <Text>contenido normal</Text>;
};

describe('Should render ErrorBoundary', () => {
  let consoleErrorSpy;

  beforeEach(() => {
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  it('Should render children when there is no error', () => {
    const { getByText } = render(
      <ErrorBoundary>
        <Bomb shouldThrow={false} />
      </ErrorBoundary>,
    );

    expect(getByText('contenido normal')).toBeTruthy();
  });

  it('Should render the fallback UI when a child throws', () => {
    const { getByText } = render(
      <ErrorBoundary>
        <Bomb shouldThrow />
      </ErrorBoundary>,
    );

    expect(getByText('Algo salió mal. Vuelve a intentar.')).toBeTruthy();
    expect(getByText('Reintentar')).toBeTruthy();
  });

  it('Should log the captured error via componentDidCatch', () => {
    render(
      <ErrorBoundary>
        <Bomb shouldThrow />
      </ErrorBoundary>,
    );

    expect(consoleErrorSpy).toHaveBeenCalledWith(
      'Error captured by ErrorBoundary:',
      expect.any(Error),
      expect.anything(),
    );
  });

  it('Should hide the splash screen on mount', () => {
    const SplashScreen = require('expo-splash-screen');

    render(
      <ErrorBoundary>
        <Bomb shouldThrow={false} />
      </ErrorBoundary>,
    );

    expect(SplashScreen.hideAsync).toHaveBeenCalled();
  });

  it('Should reset the error state and retry when "Reintentar" is pressed', () => {
    const { getByText, rerender } = render(
      <ErrorBoundary>
        <Bomb shouldThrow />
      </ErrorBoundary>,
    );

    expect(getByText('Algo salió mal. Vuelve a intentar.')).toBeTruthy();

    // Re-render with a non-throwing child before retrying, since re-throwing
    // would immediately trigger the error boundary again.
    rerender(
      <ErrorBoundary>
        <Bomb shouldThrow={false} />
      </ErrorBoundary>,
    );

    fireEvent.press(getByText('Reintentar'));

    expect(getByText('contenido normal')).toBeTruthy();
  });
});
