import { render, waitFor, act } from '../../../../utils/test-utils';
import { navigation as navigationMock } from '../../../../utils/mockNavigation/mocks/navigation';
import * as UserDataAccess from '../../../../dataAccess/User';
import * as loadUserToContext from '../../../../utils/functions/loadUserToContext';

import LoadingScreen from '../LoadingScreen';

const getFocusListener = () => {
  const call = navigationMock.addListener.mock.calls
    .filter(([eventName]) => eventName === 'focus')
    .pop();
  return call[1];
};

describe('LoadingScreen', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render the loading texts', () => {
    const surveyDoneSpy = jest.spyOn(UserDataAccess, 'surveyDone').mockResolvedValue(true);
    const { getByText } = render(LoadingScreen, undefined, {}, undefined, { removeListener: jest.fn() });

    expect(getByText('CARGANDO TU BILLETERA VIRTUAL')).toBeTruthy();
    expect(getByText('UN MOMENTO POR FAVOR...')).toBeTruthy();

    surveyDoneSpy.mockRestore();
  });

  it('should navigate to the survey flow when the survey is not done', async () => {
    const surveyDoneSpy = jest.spyOn(UserDataAccess, 'surveyDone').mockResolvedValue(false);
    const { navigation } = render(LoadingScreen, undefined, {}, undefined, { removeListener: jest.fn() });

    await waitFor(() => expect(navigation.navigate).toHaveBeenCalledWith('InformationTab'));

    await new Promise((resolve) => setTimeout(resolve, 60));

    expect(navigation.navigate).toHaveBeenCalledWith('Survey', { firstTime: true });

    surveyDoneSpy.mockRestore();
  });

  it('should not navigate to the survey flow when the survey is already done', async () => {
    const surveyDoneSpy = jest.spyOn(UserDataAccess, 'surveyDone').mockResolvedValue(true);
    const { navigation } = render(LoadingScreen, undefined, {}, undefined, { removeListener: jest.fn() });

    await waitFor(() => expect(surveyDoneSpy).toHaveBeenCalled());

    expect(navigation.navigate).not.toHaveBeenCalledWith('INFORMATION');

    surveyDoneSpy.mockRestore();
  });

  it('should navigate to Home on focus without switching users', async () => {
    const surveyDoneSpy = jest.spyOn(UserDataAccess, 'surveyDone').mockResolvedValue(true);
    const { navigation } = render(LoadingScreen, undefined, {}, undefined, { removeListener: jest.fn() });

    const listener = getFocusListener();
    await act(async () => {
      await listener();
    });

    expect(navigation.navigate).toHaveBeenCalledWith('Home', { firstTime: true });

    surveyDoneSpy.mockRestore();
  });

  it('should switch users and reload before navigating to Home when switchUserId is provided', async () => {
    const surveyDoneSpy = jest.spyOn(UserDataAccess, 'surveyDone').mockResolvedValue(true);
    const changeUserSpy = jest
      .spyOn(loadUserToContext, 'changeCurrentUserAndReload')
      .mockResolvedValue();
    const { navigation } = render(LoadingScreen, undefined, { switchUserId: 5 }, undefined, { removeListener: jest.fn() });

    const listener = getFocusListener();
    await act(async () => {
      await listener();
    });

    expect(changeUserSpy).toHaveBeenCalledWith(5, expect.any(Object));
    expect(navigation.navigate).toHaveBeenCalledWith('Home', { firstTime: true });

    changeUserSpy.mockRestore();
    surveyDoneSpy.mockRestore();
  });
});
