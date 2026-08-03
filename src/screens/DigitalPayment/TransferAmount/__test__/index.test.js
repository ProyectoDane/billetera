import React from 'react';
import { render, fireEvent } from '../../../../utils/test-utils';

import TransferAmount from '../index';

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

const baseParams = {
  recipientCBU: '2850590940090418135201',
  recipientName: 'Supermercado Ramón',
  recipientCUIT: '20-27826151-5',
  originAccountNumber: '2643000900010358135019',
  settings: { merchantName: 'Supermercado Ramón' },
};

describe('TransferAmount screen', () => {
  it('renders the title, label and amount input', () => {
    const { getByText, getByPlaceholderText } = render(TransferAmount, null, baseParams);

    expect(getByText('TRANSFERIR DINERO')).toBeTruthy();
    expect(getByText('MONTO A TRANSFERIR')).toBeTruthy();
    expect(getByText('$')).toBeTruthy();
    expect(getByPlaceholderText('0')).toBeTruthy();
  });

  it('does not show an error before the input is touched, even with an empty amount', () => {
    const { queryByText } = render(TransferAmount, null, baseParams);

    expect(queryByText('INGRESÁ UN MONTO VÁLIDO')).toBeNull();
  });

  it('shows a validation error and does not navigate when SIGUIENTE is pressed with an empty amount', () => {
    const { getByText, navigation } = render(TransferAmount, null, baseParams);

    fireEvent.press(getByText('SIGUIENTE'));

    expect(getByText('INGRESÁ UN MONTO VÁLIDO')).toBeTruthy();
    expect(navigation.navigate).not.toBeCalled();
  });

  it('strips non-numeric characters from the entered amount', () => {
    const { getByPlaceholderText, getByText, navigation } = render(
      TransferAmount,
      null,
      baseParams,
    );

    const input = getByPlaceholderText('0');
    fireEvent.changeText(input, 'a1b2c3');

    fireEvent.press(getByText('SIGUIENTE'));

    expect(navigation.navigate).toBeCalledWith(
      'TransferPaymentSource',
      expect.objectContaining({ amount: 123 }),
    );
  });

  it('navigates to TransferPaymentSource with the recipient data and the entered amount on a valid amount', () => {
    const { getByPlaceholderText, getByText, navigation } = render(
      TransferAmount,
      null,
      baseParams,
    );

    const input = getByPlaceholderText('0');
    fireEvent.changeText(input, '1500');

    fireEvent.press(getByText('SIGUIENTE'));

    expect(navigation.navigate).toBeCalledWith('TransferPaymentSource', {
      recipientCBU: baseParams.recipientCBU,
      recipientName: baseParams.recipientName,
      recipientCUIT: baseParams.recipientCUIT,
      originAccountNumber: baseParams.originAccountNumber,
      settings: baseParams.settings,
      amount: 1500,
    });
  });

  it('calls navigation.goBack when the back button is pressed', () => {
    const { getByText, navigation } = render(TransferAmount, null, baseParams);

    fireEvent.press(getByText('‹'));

    expect(navigation.goBack).toBeCalled();
  });

  it('handles missing route params gracefully', () => {
    const { getByText } = render(TransferAmount);

    expect(getByText('TRANSFERIR DINERO')).toBeTruthy();
  });
});
