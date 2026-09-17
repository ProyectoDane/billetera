import React from 'react';
import Root from './Root';

import { MoneyProvider } from './src/context/MoneyContext';
import { ManualPaymentProvider } from './src/screens/WalletLearning/AddRemove/ManualPaymentContext';
import ErrorBoundary from './src/components/ErrorBoundary/ErrorBoundary';
const App = ({ exp }) => {
  return (
    <ErrorBoundary>
      <MoneyProvider>
        <ManualPaymentProvider>
          <Root/>
        </ManualPaymentProvider>
      </MoneyProvider>
    </ErrorBoundary>
  );
};
export default App;
