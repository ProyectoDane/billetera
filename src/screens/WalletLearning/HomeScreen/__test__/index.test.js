import { render, fireEvent, waitFor, act } from '../../../../utils/test-utils';
import * as UserDataAccess from '../../../../dataAccess/User';

import HomeScreen from '../index';

const setup = (contextOverrides) => render(HomeScreen, contextOverrides);
describe('Should render HomeScreen', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('General', () => {
    it('Should render Title', () => {
      const { getByText } = setup();

      expect(getByText(/como pago/i)).toBeTruthy();
      expect(getByText(/aprende a usar tu dinero/i)).toBeTruthy();
    });
    it('Should render ButtonsComponent', () => {
      const { getAllByText, getByText } = setup();

      expect(getAllByText(/billetera/i).length).toBeGreaterThan(0);
      expect(getByText(/ahorros/i)).toBeTruthy();
      expect(getByText(/1000/i)).toBeTruthy();
      expect(getByText(/1500/i)).toBeTruthy();
    });
  });
  describe('Navigation', () => {
    it('Should navigate to MyWallet', () => {
      const { getByText, navigation } = setup();

      const button = getByText(/mi billetera/i);

      fireEvent.press(button);

      expect(navigation.navigate).toBeCalledWith('MyWallet');
    });
    it('Should navigate to MySavings', () => {
      const { getByText, navigation } = setup();

      const button = getByText(/mis ahorros/i);

      fireEvent.press(button);

      expect(navigation.navigate).toBeCalledWith('MySavings');
    });

    it('Should navigate to AddRemove for the wallet', () => {
      const { getByTestId, navigation } = setup();

      fireEvent.press(getByTestId('home-wallet-add-remove-button'));

      expect(navigation.navigate).toBeCalledWith('AddRemove', { from: 'wallet' });
    });

    it('Should navigate to WalletBuy', () => {
      const { getByTestId, navigation } = setup();

      fireEvent.press(getByTestId('home-wallet-buy-button'));

      expect(navigation.navigate).toBeCalledWith('WalletBuy', { isWallet: true });
    });

    it('Should navigate to AddRemoveSavings', () => {
      const { getByTestId, navigation } = setup();

      fireEvent.press(getByTestId('home-savings-add-remove-button'));

      expect(navigation.navigate).toBeCalledWith('AddRemoveSavings', { from: 'savings' });
    });

    it('Should navigate to SavingsBuy', () => {
      const { getByTestId, navigation } = setup();

      fireEvent.press(getByTestId('home-savings-buy-button'));

      expect(navigation.navigate).toBeCalledWith('SavingsBuy', { isWallet: false });
    });

    it('Should navigate to WishesNav', () => {
      const { getByTestId, navigation } = setup();

      fireEvent.press(getByTestId('home-wishes-card'));

      expect(navigation.navigate).toBeCalledWith('WishesNav');
    });

    it('Should navigate to CalculatorNav', () => {
      const { getByTestId, navigation } = setup();

      fireEvent.press(getByTestId('home-calculator-card'));

      expect(navigation.navigate).toBeCalledWith('CalculatorNav');
    });

    it('Should navigate to InformationNav', () => {
      const { getByTestId, navigation } = setup();

      fireEvent.press(getByTestId('home-information-card'));

      expect(navigation.navigate).toBeCalledWith('InformationNav');
    });
  });

  describe('Onboarding/Survey redirects', () => {
    it('should redirect to the onboarding flow when the tour is not done', async () => {
      const surveyDoneSpy = jest.spyOn(UserDataAccess, 'surveyDone').mockResolvedValue(true);
      const tourDoneSpy = jest.spyOn(UserDataAccess, 'tourDone').mockResolvedValue(false);

      const { navigation } = setup({ currentUser: { id: 1 } });

      await waitFor(() =>
        expect(navigation.navigate).toHaveBeenCalledWith('InformationNav', { screen: 'OnboardingNav' }),
      );

      surveyDoneSpy.mockRestore();
      tourDoneSpy.mockRestore();
    });

    it('should redirect to the survey flow after a delay when the tour is done but the survey is not', async () => {
      const surveyDoneSpy = jest.spyOn(UserDataAccess, 'surveyDone').mockResolvedValue(false);
      const tourDoneSpy = jest.spyOn(UserDataAccess, 'tourDone').mockResolvedValue(true);

      const { navigation } = setup({ currentUser: { id: 1 } });

      await waitFor(() => expect(surveyDoneSpy).toHaveBeenCalled());
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 60));
      });

      expect(navigation.navigate).toHaveBeenCalledWith('InformationNav', {
        screen: 'Survey',
        firstTime: true,
      });

      surveyDoneSpy.mockRestore();
      tourDoneSpy.mockRestore();
    });

    it('should not redirect anywhere when both the tour and survey are done', async () => {
      const surveyDoneSpy = jest.spyOn(UserDataAccess, 'surveyDone').mockResolvedValue(true);
      const tourDoneSpy = jest.spyOn(UserDataAccess, 'tourDone').mockResolvedValue(true);

      const { navigation } = setup({ currentUser: { id: 1 } });

      await waitFor(() => expect(tourDoneSpy).toHaveBeenCalled());

      expect(navigation.navigate).not.toHaveBeenCalledWith('InformationNav', expect.anything());

      surveyDoneSpy.mockRestore();
      tourDoneSpy.mockRestore();
    });
  });

  describe('Header title', () => {
    it('should show the user name in the header when a currentUser has a name', () => {
      const surveyDoneSpy = jest.spyOn(UserDataAccess, 'surveyDone').mockResolvedValue(true);
      const tourDoneSpy = jest.spyOn(UserDataAccess, 'tourDone').mockResolvedValue(true);

      const { navigation } = setup({ currentUser: { id: 1, name: 'Ana' } });

      expect(navigation.setOptions).toHaveBeenCalledWith(
        expect.objectContaining({ headerTitle: expect.any(Function) }),
      );

      surveyDoneSpy.mockRestore();
      tourDoneSpy.mockRestore();
    });

    it('should show the default INICIO title when there is no currentUser name', () => {
      const surveyDoneSpy = jest.spyOn(UserDataAccess, 'surveyDone').mockResolvedValue(true);
      const tourDoneSpy = jest.spyOn(UserDataAccess, 'tourDone').mockResolvedValue(true);

      const { navigation } = setup({ currentUser: { id: 1 } });

      expect(navigation.setOptions).toHaveBeenCalledWith(
        expect.objectContaining({ headerTitle: 'INICIO' }),
      );

      surveyDoneSpy.mockRestore();
      tourDoneSpy.mockRestore();
    });
  });
});
