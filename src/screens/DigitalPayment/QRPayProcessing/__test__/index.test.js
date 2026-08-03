import { render, waitFor } from '../../../../utils/test-utils';

import QRPayProcessing from '../index';
import * as PaymentSimulationSettingsDataAccess from '../../../../dataAccess/PaymentSimulationSettings';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

const setup = (params, customNavigationProps) =>
  render(QRPayProcessing, undefined, params, undefined, customNavigationProps);

// The screen waits a real 3000-4000ms via setTimeout before resolving, so
// these tests use real timers with a generous waitFor timeout instead of
// fake timers (which conflict with RNTL's async cleanup in this RN version).
const LONG_WAIT = { timeout: 6000 };

describe('QRPayProcessing screen', () => {
  beforeEach(() => {
    jest.spyOn(PaymentSimulationSettingsDataAccess, 'deductAccountBalance').mockResolvedValue(0);
  });

  afterEach(() => {
    PaymentSimulationSettingsDataAccess.deductAccountBalance.mockRestore();
  });

  it('should render the processing message and spinner', () => {
    const { getByText } = setup({ merchant: 'Kiosco', amount: 1000 });

    expect(getByText('PROCESANDO PAGO...')).toBeTruthy();
    expect(getByText('Esperá un momento, no cierres la aplicación.')).toBeTruthy();
  });

  it('should navigate to QRPaySuccess with route params after the delay, without deducting when payment method is not account', async () => {
    const replace = jest.fn();
    const params = {
      merchant: 'Kiosco',
      amount: 1000,
      paymentMethod: { id: 'visa' },
    };
    setup(params, { replace });

    await waitFor(() => expect(replace).toHaveBeenCalledWith('QRPaySuccess', params), LONG_WAIT);

    expect(PaymentSimulationSettingsDataAccess.deductAccountBalance).not.toHaveBeenCalled();
  }, 10000);

  it('should deduct the account balance and navigate to QRPaySuccess when payment method is "account"', async () => {
    const replace = jest.fn();
    const params = {
      merchant: 'Kiosco',
      amount: 1000,
      paymentMethod: { id: 'account' },
      totalAmount: 1070,
    };
    setup(params, { replace });

    await waitFor(
      () =>
        expect(PaymentSimulationSettingsDataAccess.deductAccountBalance).toHaveBeenCalledWith(
          1,
          1070,
        ),
      LONG_WAIT,
    );
    await waitFor(() => expect(replace).toHaveBeenCalledWith('QRPaySuccess', params), LONG_WAIT);
  }, 10000);

  it('should use the amount as the deduction fallback when totalAmount is missing', async () => {
    const replace = jest.fn();
    const params = {
      merchant: 'Kiosco',
      amount: 1500,
      paymentMethod: { id: 'account' },
    };
    setup(params, { replace });

    await waitFor(
      () =>
        expect(PaymentSimulationSettingsDataAccess.deductAccountBalance).toHaveBeenCalledWith(
          1,
          1500,
        ),
      LONG_WAIT,
    );
  }, 10000);

  it('should use currentUser.id for the deduction when provided by AddRemoveContext', async () => {
    const replace = jest.fn();
    const params = {
      merchant: 'Kiosco',
      amount: 1500,
      paymentMethod: { id: 'account' },
    };
    render(QRPayProcessing, { currentUser: { id: 7 } }, params, undefined, { replace });

    await waitFor(
      () =>
        expect(PaymentSimulationSettingsDataAccess.deductAccountBalance).toHaveBeenCalledWith(
          7,
          1500,
        ),
      LONG_WAIT,
    );
  }, 10000);
});
