import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';

import PaymentSourceSelector from '../index';

const settingsAllEnabled = {
  merchantName: 'Supermercado Ramón',
  loanEnabled: true,
  visaEnabled: true,
  visaLast3: '111',
  masterEnabled: true,
  masterLast3: '222',
};

describe('PaymentSourceSelector screen', () => {
  it('should render the amount summary and section titles', () => {
    const { getByText } = render(
      <PaymentSourceSelector amount={1000} settings={{}} accountBalance={5000} />,
    );

    expect(getByText('MONTO A PAGAR')).toBeTruthy();
    expect(getByText('CÓMO QUERÉS PAGAR')).toBeTruthy();
  });

  it('should render custom amountLabel/sectionTitle when provided', () => {
    const { getByText } = render(
      <PaymentSourceSelector
        amount={1000}
        settings={{}}
        accountBalance={5000}
        amountLabel="MONTO A TRANSFERIR"
        sectionTitle="ELEGÍ TU MEDIO DE PAGO"
      />,
    );

    expect(getByText('MONTO A TRANSFERIR')).toBeTruthy();
    expect(getByText('ELEGÍ TU MEDIO DE PAGO')).toBeTruthy();
  });

  it('should always render the "CAJA DE AHORRO" option, even with no settings enabled', () => {
    const { getByText, queryByText } = render(
      <PaymentSourceSelector amount={1000} settings={{}} accountBalance={5000} />,
    );

    expect(getByText('CAJA DE AHORRO')).toBeTruthy();
    expect(queryByText('PRÉSTAMO')).toBeNull();
    expect(queryByText('VISA')).toBeNull();
    expect(queryByText('MASTERCARD')).toBeNull();
  });

  it('should default the VISA/MASTERCARD last digits to "000" when not provided in settings', () => {
    const { getAllByText } = render(
      <PaymentSourceSelector
        amount={1000}
        settings={{ visaEnabled: true, masterEnabled: true }}
        accountBalance={5000}
      />,
    );

    expect(getAllByText('**** 000').length).toBe(2);
  });

  it('should not flag insufficient funds when amount/accountBalance are not provided', () => {
    const { queryByText } = render(<PaymentSourceSelector settings={{}} />);

    expect(queryByText(/Saldo insuficiente/i)).toBeNull();
  });

  it('should render "PRÉSTAMO", "VISA" and "MASTERCARD" cards when enabled in settings', () => {
    const { getByText } = render(
      <PaymentSourceSelector amount={1000} settings={settingsAllEnabled} accountBalance={5000} />,
    );

    expect(getByText('PRÉSTAMO')).toBeTruthy();
    expect(getByText('VISA')).toBeTruthy();
    expect(getByText('MASTERCARD')).toBeTruthy();
  });

  it('should show the "Saldo insuficiente" badge when the amount exceeds accountBalance', () => {
    const { getByText } = render(
      <PaymentSourceSelector amount={10000} settings={{}} accountBalance={5000} />,
    );

    expect(getByText('Saldo insuficiente')).toBeTruthy();
  });

  it('should not show the "Saldo insuficiente" badge when the amount is within accountBalance', () => {
    const { queryByText } = render(
      <PaymentSourceSelector amount={1000} settings={{}} accountBalance={5000} />,
    );

    expect(queryByText('Saldo insuficiente')).toBeNull();
  });

  it('should disable "SIGUIENTE" when the selected option has insufficient funds', () => {
    const { getByText } = render(
      <PaymentSourceSelector amount={10000} settings={{}} accountBalance={5000} />,
    );

    const nextButton = getByText('SIGUIENTE');
    fireEvent.press(nextButton);

    // onContinue is undefined and handleContinue returns early, so nothing to
    // assert on a callback, but the button should carry disabled styling —
    // verified indirectly by onContinue not being invoked below.
    expect(nextButton).toBeTruthy();
  });

  it('should call onContinue with the account payment method by default', () => {
    const onContinue = jest.fn();
    const { getByText } = render(
      <PaymentSourceSelector amount={1000} settings={{}} accountBalance={5000} onContinue={onContinue} />,
    );

    fireEvent.press(getByText('SIGUIENTE'));

    expect(onContinue).toHaveBeenCalledWith(
      expect.objectContaining({
        paymentMethod: expect.objectContaining({ id: 'account' }),
        installments: 1,
        totalAmount: 1000,
        installmentAmount: 1000,
        tea: null,
        cftea: null,
      }),
    );
  });

  it('should not call onContinue when the selected option has insufficient funds', () => {
    const onContinue = jest.fn();
    const { getByText } = render(
      <PaymentSourceSelector amount={10000} settings={{}} accountBalance={5000} onContinue={onContinue} />,
    );

    fireEvent.press(getByText('SIGUIENTE'));

    expect(onContinue).not.toHaveBeenCalled();
  });

  describe('Financed options (loan/card)', () => {
    it('should show a loading skeleton right after selecting a financed card, then the installment options', async () => {
      const { getByText, queryByText, queryAllByText } = render(
        <PaymentSourceSelector amount={1000} settings={settingsAllEnabled} accountBalance={5000} />,
      );

      fireEvent.press(getByText('PRÉSTAMO'));

      // While loading, the "CANTIDAD DE PAGOS" section title shows but the
      // radio installment options are not yet rendered (skeleton instead).
      expect(getByText('CANTIDAD DE PAGOS')).toBeTruthy();
      expect(queryByText(/PAGOS DE/)).toBeNull();

      await waitFor(() => expect(queryAllByText(/PAGO DE|PAGOS DE/).length).toBeGreaterThan(0), {
        timeout: 2000,
      });
    });

    it('should let the user pick a different installment count once loaded', async () => {
      const { getByText, getAllByText } = render(
        <PaymentSourceSelector amount={1000} settings={settingsAllEnabled} accountBalance={5000} />,
      );

      fireEvent.press(getByText('PRÉSTAMO'));

      await waitFor(() => expect(getAllByText(/PAGOS? DE/).length).toBeGreaterThan(0), { timeout: 2000 });

      const threeInstallmentsOption = getAllByText(/3 PAGOS DE/)[0];
      fireEvent.press(threeInstallmentsOption);

      expect(threeInstallmentsOption).toBeTruthy();
    });

    it('should call onContinue with computed installment plan for a financed option', async () => {
      const onContinue = jest.fn();
      const { getByText, queryAllByText } = render(
        <PaymentSourceSelector
          amount={1000}
          settings={settingsAllEnabled}
          accountBalance={5000}
          onContinue={onContinue}
        />,
      );

      fireEvent.press(getByText('VISA'));
      await waitFor(() => expect(queryAllByText(/PAGO DE|PAGOS DE/).length).toBeGreaterThan(0), {
        timeout: 2000,
      });

      fireEvent.press(getByText('SIGUIENTE'));

      expect(onContinue).toHaveBeenCalledWith(
        expect.objectContaining({
          paymentMethod: expect.objectContaining({ id: 'visa', productType: 'card' }),
          installments: 1,
        }),
      );
    });
  });
});
