import { render, fireEvent } from '../../../../../utils/test-utils';
import { navigation as navigationMock } from '../../../../../utils/mockNavigation/mocks/navigation';

import ManualPayment from '../ManualPayment';

const baseProps = {
  initialBills: [{ id: 1, image: 'bill1', amount: 100, quantity: 2 }],
  initialCoins: [{ id: 2, image: 'coin1', amount: 5, quantity: 3 }],
  initialTotal: 300,
  setActualTotal: jest.fn(),
  setActualBills: jest.fn(),
  setActualCoins: jest.fn(),
  totalPayment: 50,
  setTotalPayment: jest.fn(),
  onSave: jest.fn(),
};

// The navigation mock is a module-level singleton reused across renders, so
// its `addListener` calls accumulate across tests unless cleared.
const getBeforeRemoveListener = () => {
  const call = navigationMock.addListener.mock.calls
    .filter(([eventName]) => eventName === 'beforeRemove')
    .pop();
  return call[1];
};

const setup = (propsOverrides = {}) =>
  render(
    ManualPayment,
    undefined,
    undefined,
    { ...baseProps, ...propsOverrides },
    { dispatch: jest.fn() },
  );

describe('ManualPayment screen', () => {
  beforeEach(() => {
    navigationMock.addListener.mockClear();
  });

  it('should render the total and "TE FALTA PAGAR" when totalPayment is positive', () => {
    const { getByText } = setup({ totalPayment: 50 });

    expect(getByText('TOTAL')).toBeTruthy();
    expect(getByText('TE FALTA PAGAR')).toBeTruthy();
  });

  it('should render "PAGASTE JUSTO" when totalPayment is exactly zero', () => {
    const { getByText } = setup({ totalPayment: 0 });

    expect(getByText('PAGASTE JUSTO')).toBeTruthy();
  });

  it('should render "TU VUELTO ES" with the absolute value when totalPayment is negative', () => {
    const { getByText } = setup({ totalPayment: -25 });

    expect(getByText('TU VUELTO ES')).toBeTruthy();
  });

  it('should disable CONFIRMAR while totalPayment is still positive', () => {
    const { getByText } = setup({ totalPayment: 50 });

    const button = getByText('CONFIRMAR');
    fireEvent.press(button);

    expect(baseProps.onSave).not.toHaveBeenCalled();
  });

  it('should call onSave when CONFIRMAR is pressed and totalPayment is zero or less', () => {
    const onSave = jest.fn();
    const { getByText } = setup({ totalPayment: 0, onSave });

    fireEvent.press(getByText('CONFIRMAR'));

    expect(onSave).toHaveBeenCalled();
  });

  it('should call navigation.goBack when pressing VOLVER', () => {
    const { getByText, navigation } = setup();

    fireEvent.press(getByText('VOLVER'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('should discard changes and dispatch the navigation action on beforeRemove', () => {
    const setActualTotal = jest.fn();
    const setActualBills = jest.fn();
    const setActualCoins = jest.fn();
    const setTotalPayment = jest.fn();
    const { navigation } = setup({
      setActualTotal,
      setActualBills,
      setActualCoins,
      setTotalPayment,
    });

    const listener = getBeforeRemoveListener();
    const action = { type: 'GO_BACK' };
    listener({ data: { action } });

    expect(setTotalPayment).toHaveBeenCalledWith(0);
    expect(setActualTotal).toHaveBeenCalledWith(baseProps.initialTotal);
    expect(setActualBills).toHaveBeenCalledWith(baseProps.initialBills);
    expect(setActualCoins).toHaveBeenCalledWith(baseProps.initialCoins);
    expect(navigation.dispatch).toHaveBeenCalledWith(action);
  });

  it('should not discard when isLoading is true (already saving)', () => {
    const setActualTotal = jest.fn();
    const { getByText, navigation } = setup({ totalPayment: 0, setActualTotal });

    fireEvent.press(getByText('CONFIRMAR'));

    const listener = getBeforeRemoveListener();
    listener({ data: { action: { type: 'GO_BACK' } } });

    expect(setActualTotal).not.toHaveBeenCalled();
    expect(navigation.dispatch).not.toHaveBeenCalled();
  });
});
