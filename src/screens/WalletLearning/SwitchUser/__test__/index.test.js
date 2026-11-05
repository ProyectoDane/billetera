import { render, fireEvent, waitFor } from '../../../../utils/test-utils';

import SwitchUser from '../index';
import * as UserDataAccess from '../../../../dataAccess/User';
import { SCREEN_NAME } from '../../../../constants';

const mockUsers = [
  { id: 1, name: 'JUAN', photo: null },
  { id: 2, name: '', photo: null },
  { id: 3, name: 'MARIA', photo: 'file://photo.png' },
];

const setup = async (overrides) => {
  const utils = render(SwitchUser, overrides);
  await waitFor(() => expect(utils.getByText(/juan/i)).toBeTruthy());
  return utils;
};

describe('Should render SwitchUser screen', () => {
  beforeEach(() => {
    jest.spyOn(UserDataAccess, 'getAllUsers').mockResolvedValue(mockUsers);
  });

  afterEach(() => {
    UserDataAccess.getAllUsers.mockRestore();
  });

  it('Should render every user retrieved from the DB', async () => {
    const { getByText } = await setup();

    expect(getByText('JUAN')).toBeTruthy();
    expect(getByText('MARIA')).toBeTruthy();
  });

  it('Should render a fallback name for users without a name', async () => {
    const { getByText } = await setup();

    expect(getByText('USUARIO 2')).toBeTruthy();
  });

  it('Should set current user and navigate to Home when the selected user has a name', async () => {
    const setCurrentUser = jest.fn();
    const { getByText, navigation } = await setup({ setCurrentUser });

    fireEvent.press(getByText('JUAN'));

    expect(setCurrentUser).toHaveBeenCalledWith(mockUsers[0]);
    expect(navigation.navigate).toHaveBeenCalledWith(SCREEN_NAME.HOME);
  });

  it('Should navigate to Profile when the selected user has no name', async () => {
    const { getByText, navigation } = await setup();

    fireEvent.press(getByText('USUARIO 2'));

    await waitFor(() => expect(navigation.navigate).toHaveBeenCalledWith(SCREEN_NAME.PROFILE));
  });
});
