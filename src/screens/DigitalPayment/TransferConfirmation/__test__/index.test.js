import React from 'react';
import { render, fireEvent } from '../../../../utils/test-utils';

import TransferConfirmation from '../index';
import { formatNum } from '../../../../utils/functions/formatNum';
import { paymentMethodLabel } from '../../PaymentSourceSelector';

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

// The base navigation mock does not include `replace`, used by this screen
// to move on to TransferProcessing, so it is injected via customNavigationProps.
const withReplaceMock = () => ({ replace: jest.fn() });

const baseParams = {
  recipientCBU: '2850590940090418135201',
  recipientName: 'Supermercado Ramón',
  recipientCUIT: '20-27826151-5',
  originAccountNumber: '2643000900010358135019',
  amount: 1500,
};

describe('TransferConfirmation screen', () => {
  it('renders the recipient, CBU, CUIT, amount and payment method for a single payment (no paymentMethod)', () => {
    const params = { ...baseParams, paymentMethod: undefined, installments: 1 };
    const { getAllByText, getByText } = render(TransferConfirmation, null, params);

    expect(getAllByText('CONFIRMAR TRANSFERENCIA').length).toBeGreaterThan(0);
    expect(getByText('LE VAS A TRANSFERIR A:')).toBeTruthy();
    expect(getByText(params.recipientName)).toBeTruthy();
    expect(getByText(params.recipientCBU)).toBeTruthy();
    expect(getByText(params.recipientCUIT)).toBeTruthy();
    expect(getByText(formatNum(params.amount))).toBeTruthy();
    expect(getByText(paymentMethodLabel(undefined))).toBeTruthy();
  });

  it('renders the payment method label for a selected payment method', () => {
    const params = {
      ...baseParams,
      paymentMethod: { id: 'account', title: 'CAJA DE AHORRO' },
      installments: 1,
    };
    const { getByText } = render(TransferConfirmation, null, params);

    expect(getByText('CAJA DE AHORRO / DINERO EN CUENTA')).toBeTruthy();
  });

  it('does not render installments/total rows when installments <= 1', () => {
    const params = { ...baseParams, paymentMethod: undefined, installments: 1 };
    const { queryByText } = render(TransferConfirmation, null, params);

    expect(queryByText('CUOTAS')).toBeNull();
    expect(queryByText('TOTAL A PAGAR')).toBeNull();
  });

  it('renders installments and total rows when installments > 1', () => {
    const params = {
      ...baseParams,
      paymentMethod: { id: 'visa', brand: 'VISA', title: 'TARJETA DE CRÉDITO' },
      installments: 3,
      totalAmount: 1800,
      installmentAmount: 600,
    };
    const { getByText } = render(TransferConfirmation, null, params);

    expect(getByText('CUOTAS')).toBeTruthy();
    expect(getByText(`3 pagos de ${formatNum(600)}`)).toBeTruthy();
    expect(getByText('TOTAL A PAGAR')).toBeTruthy();
    expect(getByText(formatNum(1800))).toBeTruthy();
    expect(getByText('TARJETA DE CRÉDITO VISA')).toBeTruthy();
  });

  it('does not show a back button (showBackButton is false)', () => {
    const { queryByText } = render(TransferConfirmation, null, baseParams);

    expect(queryByText('‹')).toBeNull();
  });

  it('replaces navigation with TransferProcessing and the full route params when confirming', () => {
    const params = { ...baseParams, paymentMethod: undefined, installments: 1 };
    const { getByTestId, navigation } = render(
      TransferConfirmation,
      null,
      params,
      undefined,
      withReplaceMock(),
    );

    fireEvent.press(getByTestId('transfer-confirm-button'));

    expect(navigation.replace).toBeCalledWith('TransferProcessing', params);
  });

  it('handles missing route params gracefully, defaulting amount to 0', () => {
    const { getAllByText, getByText } = render(TransferConfirmation);

    expect(getAllByText('CONFIRMAR TRANSFERENCIA').length).toBeGreaterThan(0);
    expect(getByText(formatNum(0))).toBeTruthy();
  });
});
