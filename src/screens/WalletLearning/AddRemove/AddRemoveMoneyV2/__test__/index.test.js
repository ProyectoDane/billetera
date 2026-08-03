import { render, fireEvent } from '../../../../../utils/test-utils';
import { navigation as navigationMock } from '../../../../../utils/mockNavigation/mocks/navigation';

import AddRemove from '../AddRemove';

const baseProps = {
  initialBills: [{ id: 1, image: 'bill1', amount: 100, quantity: 2 }],
  initialCoins: [{ id: 2, image: 'coin1', amount: 5, quantity: 3 }],
  initialTotal: 300,
  actualTotal: 300,
  setActualTotal: jest.fn(),
  setActualBills: jest.fn(),
  setActualCoins: jest.fn(),
  onSave: jest.fn(),
  hasUnsavedChanges: false,
  title: 'MI BILLETERA',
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
    AddRemove,
    {},
    undefined,
    { ...baseProps, ...propsOverrides },
    { dispatch: jest.fn() },
  );

describe('Should render AddRemove screen', () => {
  beforeEach(() => {
    navigationMock.addListener.mockClear();
  });

  it('Should render the title, current amount and both tabs', () => {
    const { getByText, getAllByText } = setup();

    expect(getByText('MI BILLETERA')).toBeTruthy();
    expect(getByText(/300/)).toBeTruthy();
    expect(getAllByText('BILLETES').length).toBeGreaterThan(0);
    expect(getAllByText('MONEDAS').length).toBeGreaterThan(0);
  });

  it('Should render the GUARDAR button disabled when there are no unsaved changes', () => {
    const { getByText } = setup({ hasUnsavedChanges: false });

    const button = getByText('GUARDAR');
    fireEvent.press(button);

    expect(baseProps.onSave).not.toBeCalled();
  });

  it('Should call onSave when GUARDAR is pressed with unsaved changes', () => {
    const onSave = jest.fn();
    const { getByText } = setup({ hasUnsavedChanges: true, onSave });

    fireEvent.press(getByText('GUARDAR'));

    expect(onSave).toBeCalled();
  });

  it('Should show a discard confirmation alert when leaving with unsaved changes', () => {
    const { Alert } = require('react-native');
    setup({ hasUnsavedChanges: true });

    const listener = getBeforeRemoveListener();
    const preventDefault = jest.fn();
    listener({ preventDefault, data: { action: { type: 'GO_BACK' } } });

    expect(preventDefault).toBeCalled();
    expect(Alert.alert).toBeCalledWith(
      'HAY CAMBIOS SIN GUARDAR',
      expect.any(String),
      expect.any(Array),
    );
  });

  it('Should discard changes and dispatch the navigation action when confirmed', () => {
    const { Alert } = require('react-native');
    const setActualTotal = jest.fn();
    const setActualBills = jest.fn();
    const setActualCoins = jest.fn();
    const { navigation } = setup({
      hasUnsavedChanges: true,
      setActualTotal,
      setActualBills,
      setActualCoins,
    });

    const listener = getBeforeRemoveListener();
    const action = { type: 'GO_BACK' };
    listener({ preventDefault: jest.fn(), data: { action } });

    const alertCallArgs = Alert.alert.mock.calls[Alert.alert.mock.calls.length - 1];
    const buttons = alertCallArgs[2];
    const discardButton = buttons.find((b) => b.text === 'DESCARTAR');
    discardButton.onPress();

    expect(setActualTotal).toBeCalledWith(baseProps.initialTotal);
    expect(setActualBills).toBeCalledWith(baseProps.initialBills);
    expect(setActualCoins).toBeCalledWith(baseProps.initialCoins);
    expect(navigation.dispatch).toBeCalledWith(action);
  });

  it('Should not show the alert when leaving without unsaved changes', () => {
    const { Alert } = require('react-native');
    Alert.alert.mockClear();
    setup({ hasUnsavedChanges: false });

    const listener = getBeforeRemoveListener();
    const preventDefault = jest.fn();
    listener({ preventDefault, data: { action: { type: 'GO_BACK' } } });

    expect(preventDefault).not.toBeCalled();
    expect(Alert.alert).not.toBeCalled();
  });
});

