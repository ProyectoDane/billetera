import React from 'react';
import { render, fireEvent } from '../../../../utils/test-utils';

import TransferPaymentSource from '../index';
import { DEFAULT_PAYMENT_SETTINGS } from '../../../../dataAccess/PaymentSimulationSettings';

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

// PaymentSourceSelector has its own dedicated test suite
// (src/screens/DigitalPayment/PaymentSourceSelector/__test__/index.test.js).
// Here it is mocked so these tests focus only on TransferPaymentSource's own
// responsibilities: resolving route params/accountBalance and wiring
// onContinue into a TransferConfirmation navigation call.
jest.mock('../../PaymentSourceSelector', () => {
  const ReactMock = require('react');
  const { View, Text, Pressable } = require('react-native');

  const MockPaymentSourceSelector = ({
    amount,
    settings,
    accountBalance,
    amountLabel,
    sectionTitle,
    onContinue,
  }) => (
    <View>
      <Text>{amountLabel}</Text>
      <Text>{sectionTitle}</Text>
      <Text testID="mock-amount">{String(amount)}</Text>
      <Text testID="mock-account-balance">{String(accountBalance)}</Text>
      <Text testID="mock-settings">{JSON.stringify(settings)}</Text>
      <Pressable
        testID="mock-continue-button"
        onPress={() =>
          onContinue({
            paymentMethod: { id: 'account', title: 'CAJA DE AHORRO' },
            installments: 1,
            totalAmount: amount,
            installmentAmount: amount,
            tea: null,
            cftea: null,
          })
        }
      >
        <Text>MOCK CONTINUE</Text>
      </Pressable>
    </View>
  );

  return {
    __esModule: true,
    default: MockPaymentSourceSelector,
  };
});

const baseParams = {
  recipientCBU: '2850590940090418135201',
  recipientName: 'Supermercado Ramón',
  recipientCUIT: '20-27826151-5',
  originAccountNumber: '2643000900010358135019',
  settings: { merchantName: 'Supermercado Ramón', accountBalance: 50000 },
  amount: 1500,
};

describe('TransferPaymentSource screen', () => {
  it('renders the header and forwards amount/sectionTitle/settings to PaymentSourceSelector', () => {
    const { getByText, getByTestId } = render(TransferPaymentSource, null, baseParams);

    expect(getByText('TRANSFERIR DINERO')).toBeTruthy();
    expect(getByText('MONTO A TRANSFERIR')).toBeTruthy();
    expect(getByText('CUENTA DE ORIGEN')).toBeTruthy();
    expect(getByTestId('mock-amount').props.children).toBe('1500');
    expect(getByTestId('mock-settings').props.children).toBe(JSON.stringify(baseParams.settings));
  });

  it('uses the accountBalance configured in settings when present', () => {
    const { getByTestId } = render(TransferPaymentSource, null, baseParams);

    expect(getByTestId('mock-account-balance').props.children).toBe('50000');
  });

  it('falls back to the default accountBalance when settings does not provide one', () => {
    const params = { ...baseParams, settings: { merchantName: 'Supermercado Ramón' } };
    const { getByTestId } = render(TransferPaymentSource, null, params);

    expect(getByTestId('mock-account-balance').props.children).toBe(
      String(DEFAULT_PAYMENT_SETTINGS.accountBalance),
    );
  });

  it('navigates to TransferConfirmation merging the route params with the selected payment payload', () => {
    const { getByTestId, navigation } = render(TransferPaymentSource, null, baseParams);

    fireEvent.press(getByTestId('mock-continue-button'));

    expect(navigation.navigate).toBeCalledWith('TransferConfirmation', {
      recipientCBU: baseParams.recipientCBU,
      recipientName: baseParams.recipientName,
      recipientCUIT: baseParams.recipientCUIT,
      originAccountNumber: baseParams.originAccountNumber,
      amount: baseParams.amount,
      paymentMethod: { id: 'account', title: 'CAJA DE AHORRO' },
      installments: 1,
      totalAmount: baseParams.amount,
      installmentAmount: baseParams.amount,
      tea: null,
      cftea: null,
    });
  });

  it('calls navigation.goBack when the back button is pressed', () => {
    const { getByText, navigation } = render(TransferPaymentSource, null, baseParams);

    fireEvent.press(getByText('‹'));

    expect(navigation.goBack).toBeCalled();
  });

  it('handles missing route params gracefully, falling back to the default accountBalance', () => {
    const { getByText, getByTestId } = render(TransferPaymentSource);

    expect(getByText('TRANSFERIR DINERO')).toBeTruthy();
    expect(getByTestId('mock-account-balance').props.children).toBe(
      String(DEFAULT_PAYMENT_SETTINGS.accountBalance),
    );
  });
});
