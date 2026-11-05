import { waitFor } from '@testing-library/react-native';
import { render } from '../../../../utils/test-utils';

import TransferProcessing from '../index';
import * as PaymentSimulationSettings from '../../../../dataAccess/PaymentSimulationSettings';

// The base navigation mock does not include `replace`, used by this screen
// to move on to TransferSuccess, so it is injected via customNavigationProps.
const withReplaceMock = () => ({ replace: jest.fn() });

// The component uses a real ~4000-4500ms setTimeout before navigating.
// Using fake timers here caused the async `await deductAccountBalance(...)`
// call inside the timer callback to hang indefinitely (an interaction issue
// between fake timers and RTL's async cleanup in this environment), so real
// timers + a generous waitFor timeout are used instead.
const waitForProcessingToFinish = (navigation) =>
  waitFor(() => expect(navigation.replace).toHaveBeenCalled(), { timeout: 6000 });

describe('Should render TransferProcessing screen', () => {
  beforeEach(() => {
    jest.spyOn(PaymentSimulationSettings, 'deductAccountBalance').mockResolvedValue(1000);
  });

  afterEach(() => {
    PaymentSimulationSettings.deductAccountBalance.mockRestore();
  });

  it('Should render the processing texts', () => {
    const { getByText } = render(TransferProcessing);

    expect(getByText('PROCESANDO TRANSFERENCIA...')).toBeTruthy();
    expect(getByText('Esperá un momento, no cierres la aplicación.')).toBeTruthy();
  });

  it('Should navigate to TransferSuccess after the processing delay, forwarding route params', async () => {
    const params = {
      recipientName: 'JUAN PEREZ',
      recipientCBU: '123456',
      amount: 500,
      paymentMethod: { id: 'wallet', title: 'MI BILLETERA' },
    };
    const { navigation } = render(
      TransferProcessing,
      null,
      params,
      undefined,
      withReplaceMock(),
    );

    await waitForProcessingToFinish(navigation);

    expect(navigation.replace).toHaveBeenCalledWith('TransferSuccess', params);
    expect(PaymentSimulationSettings.deductAccountBalance).not.toHaveBeenCalled();
  }, 10000);

  it('Should deduct account balance when paymentMethod is "account" before navigating', async () => {
    const params = {
      recipientName: 'JUAN PEREZ',
      totalAmount: 700,
      paymentMethod: { id: 'account', title: 'CAJA DE AHORRO' },
    };
    const { navigation } = render(
      TransferProcessing,
      { currentUser: { id: 42 } },
      params,
      undefined,
      withReplaceMock(),
    );

    await waitForProcessingToFinish(navigation);

    expect(PaymentSimulationSettings.deductAccountBalance).toHaveBeenCalledWith(42, 700);
    expect(navigation.replace).toHaveBeenCalledWith('TransferSuccess', params);
  }, 10000);

  it('Should use amount when totalAmount is not provided for "account" payment method', async () => {
    const params = {
      amount: 300,
      paymentMethod: { id: 'account' },
    };
    const { navigation } = render(TransferProcessing, null, params, undefined, withReplaceMock());

    await waitForProcessingToFinish(navigation);

    expect(PaymentSimulationSettings.deductAccountBalance).toHaveBeenCalledWith(1, 300);
  }, 10000);

  it('Should default userId to 1 when there is no currentUser', async () => {
    const params = {
      amount: 300,
      paymentMethod: { id: 'account' },
    };
    const { navigation } = render(
      TransferProcessing,
      { currentUser: null },
      params,
      undefined,
      withReplaceMock(),
    );

    await waitForProcessingToFinish(navigation);

    expect(PaymentSimulationSettings.deductAccountBalance).toHaveBeenCalledWith(1, 300);
  }, 10000);

  it('Should clear the timeout on unmount to avoid navigating after the component is gone', () => {
    const clearTimeoutSpy = jest.spyOn(global, 'clearTimeout');
    const { unmount } = render(
      TransferProcessing,
      null,
      { amount: 100 },
      undefined,
      withReplaceMock(),
    );

    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
    clearTimeoutSpy.mockRestore();
  });
});
