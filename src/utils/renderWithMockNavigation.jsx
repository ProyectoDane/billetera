// Vendor
import { render } from '@testing-library/react-native';

// Internal
import { getWithMockNavigation } from './mockNavigation';
import { AddRemoveContext } from '../screens/WalletLearning/AddRemove/AddRemoveContext';
import { ManualPaymentContext } from '../screens/WalletLearning/AddRemove/ManualPaymentContext';

// Default value used to satisfy screens/components that read from
// AddRemoveContext without every test needing to build the full shape.
export const defaultAddRemoveContextValue = {
  actualBillsSavings: [],
  setActualBillsSavings: jest.fn(),
  actualCoinsSavings: [],
  setActualCoinsSavings: jest.fn(),
  totalMoneySavings: 1500,
  setTotalMoneySavings: jest.fn(),
  actualMoneySavings: 0,
  setActualMoneySavings: jest.fn(),
  initialBillsMoneySavings: [],
  setInitialBillsMoneySavings: jest.fn(),
  actualBillsMoneySavings: [],
  setActualBillsMoneySavings: jest.fn(),
  initialCoinsMoneySavings: [],
  setInitialCoinsMoneySavings: jest.fn(),
  actualCoinsMoneySavings: [],
  setActualCoinsMoneySavings: jest.fn(),

  actualBills: [],
  setActualBills: jest.fn(),
  actualCoins: [],
  setActualCoins: jest.fn(),
  totalMoneyWallet: 1000,
  setTotalMoneyWallet: jest.fn(),
  actualMoneyWallet: 0,
  setActualMoneyWallet: jest.fn(),
  initialBillsMoneyWallet: [],
  setInitialBillsMoneyWallet: jest.fn(),
  actualBillsMoneyWallet: [],
  setActualBillsMoneyWallet: jest.fn(),
  initialCoinsMoneyWallet: [],
  setInitialCoinsMoneyWallet: jest.fn(),
  actualCoinsMoneyWallet: [],
  setActualCoinsMoneyWallet: jest.fn(),

  currentUser: {},
  setCurrentUser: jest.fn(),

  hasPurchase: false,
  setPurchase: jest.fn(),

  reloadMoney: jest.fn(async () => {}),
  forceRefresh: jest.fn(),
  waitRefresh: jest.fn(async () => {}),
  wait: jest.fn(async () => {}),
};

export const defaultManualPaymentContextValue = {};

const getWrapper =
  (addRemoveContextValue, manualPaymentContextValue) =>
    ({ children }) => (
      <AddRemoveContext.Provider value={addRemoveContextValue}>
        <ManualPaymentContext.Provider value={manualPaymentContextValue}>
          {children}
        </ManualPaymentContext.Provider>
      </AddRemoveContext.Provider>
    );

/**
 *  This function, inject to the component the navigation context and props.
 *
 * @param ui Component we want to test example: Component.
 * @param state Overrides merged into the default AddRemoveContext value. Pass
 *   `false`/`null` to skip wrapping with AddRemoveContext entirely.
 * @param params Params to pass inside of route params.
 * @param props Custom props to be pass to the component.
 * @param customNavigationProps Custom props to pass to the navigation.
 * @param route Route to be passed to the mocked navigation.
 * @param manualPaymentState Overrides merged into ManualPaymentContext value.
 * @returns all the props and the render api.
 */
export const renderWithMockNavigation = (
  ui,
  state,
  params,
  props,
  customNavigationProps,
  route,
  manualPaymentState,
) => {
  const withMock = getWithMockNavigation({
    Component: ui,
    props,
    params,
    customNavigationProps,
    route,
  });

  const addRemoveContextValue =
    state === false || state === null
      ? defaultAddRemoveContextValue
      : { ...defaultAddRemoveContextValue, ...state };

  const manualPaymentContextValue = {
    ...defaultManualPaymentContextValue,
    ...manualPaymentState,
  };

  const Wrapper = getWrapper(addRemoveContextValue, manualPaymentContextValue);
  const renderApi = render(withMock.ui, { wrapper: Wrapper });

  return {
    ...withMock.props,
    ...renderApi,
  };
};

export default renderWithMockNavigation;
