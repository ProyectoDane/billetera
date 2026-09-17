import React from 'react';
import Root from './Root';
import { MoneyProvider } from './src/context/MoneyContext';
import ErrorBoundary from './src/components/ErrorBoundary/ErrorBoundary';

const App = () => (
  <ErrorBoundary>
    <MoneyProvider>
      <Root />
    </MoneyProvider>
  </ErrorBoundary>
);

export default App;
