import React from 'react';
import { render, fireEvent } from '../../../../utils/test-utils';

import TransferPaymentFlow from '../index';

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

describe('TransferPaymentFlow screen', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it('renders the header and the first step of the stepper', () => {
    const { getByText } = render(TransferPaymentFlow);

    expect(getByText('TRANSFERIR DINERO')).toBeTruthy();
    expect(getByText('INGRESÁ EL ALIAS O ELEGI UNO DE TUS CONTACTOS.')).toBeTruthy();
  });

  it('shows only the CONTINUAR button (no back button) on the first step', () => {
    const { getByText, queryByText } = render(TransferPaymentFlow);

    expect(getByText('CONTINUAR')).toBeTruthy();
    expect(queryByText('VOLVER AL PASO ANTERIOR')).toBeNull();
  });

  it('calls navigation.goBack when cancelling from the first step', () => {
    const { getByText, navigation } = render(TransferPaymentFlow);

    fireEvent.press(getByText('‹'));

    expect(navigation.goBack).toBeCalled();
  });

  it('advances through all the steps and shows the back button once past the first step', () => {
    const { getByText, queryByText } = render(TransferPaymentFlow);

    fireEvent.press(getByText('CONTINUAR'));
    expect(getByText('REVISAR QUE LOS DATOS SEAN\nCORRECTOS.')).toBeTruthy();
    expect(getByText('VOLVER AL PASO ANTERIOR')).toBeTruthy();

    fireEvent.press(getByText('CONTINUAR'));
    expect(getByText('ESCRIBI EL PRECIO QUE VAS A\nTRANSFERIR.')).toBeTruthy();

    fireEvent.press(getByText('CONTINUAR'));
    expect(getByText('APRETÁ EL BOTÓN CONFIRMAR.')).toBeTruthy();
    expect(queryByText('CONTINUAR')).toBeNull();
    expect(getByText('FINALIZAR')).toBeTruthy();
  });

  it('navigates to DigitalPayment when the flow is completed from the last step', () => {
    const { getByText, navigation } = render(TransferPaymentFlow);

    fireEvent.press(getByText('CONTINUAR'));
    fireEvent.press(getByText('CONTINUAR'));
    fireEvent.press(getByText('CONTINUAR'));
    fireEvent.press(getByText('FINALIZAR'));

    expect(navigation.navigate).toBeCalledWith('DigitalPayment');
  });

  it('goes back to the previous step when VOLVER AL PASO ANTERIOR is pressed, without calling navigation.goBack', () => {
    const { getByText, navigation } = render(TransferPaymentFlow);

    fireEvent.press(getByText('CONTINUAR'));
    expect(getByText('REVISAR QUE LOS DATOS SEAN\nCORRECTOS.')).toBeTruthy();

    const callsBeforeGoingBack = navigation.goBack.mock.calls.length;
    fireEvent.press(getByText('VOLVER AL PASO ANTERIOR'));
    expect(getByText('INGRESÁ EL ALIAS O ELEGI UNO DE TUS CONTACTOS.')).toBeTruthy();
    expect(navigation.goBack.mock.calls.length).toBe(callsBeforeGoingBack);
  });
});
