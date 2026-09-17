// Vendor
import { render } from '@testing-library/react-native';

// Internal
import { getWithMockNavigation } from './mockNavigation';
import {
  MoneyActionsContext,
  SavingsMoneyContext,
  UserContext,
  WalletMoneyContext,
} from '../context/MoneyContext';

export const defaultWalletValue = { bills: [], coins: [], total: 1000 };
export const defaultSavingsValue = { bills: [], coins: [], total: 1500 };

export const defaultMoneyContextValue = {
  currentUser: {},
  setCurrentUser: jest.fn(),

  hasPurchase: false,
  setPurchase: jest.fn(),

  reloadMoney: jest.fn(async () => {}),
  forceRefresh: jest.fn(),
  waitRefresh: jest.fn(async () => {}),
};

const getWrapper =
  (shared, wallet, savings) =>
    ({ children }) => (
      <MoneyActionsContext.Provider value={shared}>
        <UserContext.Provider value={shared}>
          <WalletMoneyContext.Provider value={wallet}>
            <SavingsMoneyContext.Provider value={savings}>{children}</SavingsMoneyContext.Provider>
          </WalletMoneyContext.Provider>
        </UserContext.Provider>
      </MoneyActionsContext.Provider>
    );

/**
 * Renders a screen with mocked navigation and the four money contexts.
 *
 * @param ui Component under test.
 * @param state Overrides for the user/actions contexts. `state.wallet` and
 *   `state.savings` override the holdings snapshots (`{ bills, coins, total }`).
 * @param params Route params.
 * @param props Extra props for the component.
 * @param customNavigationProps Overrides for the navigation mock.
 * @param route Route object for the navigation mock.
 */
export const renderWithMockNavigation = (ui, state, params, props, customNavigationProps, route) => {
  const withMock = getWithMockNavigation({
    Component: ui,
    props,
    params,
    customNavigationProps,
    route,
  });

  const { wallet, savings, ...overrides } = state || {};
  const shared = { ...defaultMoneyContextValue, ...overrides };
  const Wrapper = getWrapper(shared, { ...defaultWalletValue, ...wallet }, { ...defaultSavingsValue, ...savings });
  const renderApi = render(withMock.ui, { wrapper: Wrapper });

  return {
    ...withMock.props,
    ...renderApi,
  };
};

export default renderWithMockNavigation;
