import { render, fireEvent, waitFor } from '../../../../utils/test-utils';

import Profile from '../index';
import * as UserDataAccess from '../../../../dataAccess/User';
import { labels } from '../../../../constants';

jest.mock('expo-image-picker', () => ({
  requestMediaLibraryPermissionsAsync: jest.fn(() =>
    Promise.resolve({ granted: true }),
  ),
  requestCameraPermissionsAsync: jest.fn(() =>
    Promise.resolve({ granted: true }),
  ),
  launchImageLibraryAsync: jest.fn(() =>
    Promise.resolve({ canceled: false, assets: [{ uri: 'file://gallery' }] }),
  ),
  launchCameraAsync: jest.fn(() =>
    Promise.resolve({ canceled: false, assets: [{ uri: 'file://camera' }] }),
  ),
  MediaTypeOptions: { All: 'All' },
}));

const mockUser = { id: 1, name: 'Juan', photo: '' };

const setup = async (contextState) => {
  const utils = render(Profile, {
    currentUser: { id: 1 },
    setCurrentUser: jest.fn(),
    ...contextState,
  });
  await waitFor(() =>
    expect(
      utils.getByPlaceholderText(labels.insertName.toUpperCase()),
    ).toBeTruthy(),
  );
  return utils;
};

describe('Profile screen', () => {
  beforeEach(() => {
    jest.spyOn(UserDataAccess, 'getUser').mockResolvedValue(mockUser);
    jest.spyOn(UserDataAccess, 'updateName').mockResolvedValue();
    jest.spyOn(UserDataAccess, 'updatePhoto').mockResolvedValue();
  });

  afterEach(() => {
    UserDataAccess.getUser.mockRestore();
    UserDataAccess.updateName.mockRestore();
    UserDataAccess.updatePhoto.mockRestore();
  });

  it('should render the user name', async () => {
    const { getByDisplayValue } = await setup();

    await waitFor(() => expect(getByDisplayValue('JUAN')).toBeTruthy());
  });

  it('should update the name and notify the context when finishing edit', async () => {
    const setCurrentUser = jest.fn();
    const { getByPlaceholderText } = await setup({ setCurrentUser });

    const input = getByPlaceholderText(labels.insertName.toUpperCase());
    fireEvent(input, 'onEndEditing', {
      nativeEvent: { text: 'PEDRO' },
    });

    await waitFor(() => {
      expect(UserDataAccess.updateName).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'PEDRO' }),
      );
      expect(setCurrentUser).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'PEDRO' }),
      );
    });
  });

  it('should navigate to SwitchUser screen', async () => {
    const { getByText, navigation } = await setup();

    fireEvent.press(getByText('CAMBIAR DE USUARIO'));

    expect(navigation.navigate).toHaveBeenCalledWith('SwitchUser');
  });

  it('should update the photo and notify the context when a gallery image is picked', async () => {
    const setCurrentUser = jest.fn();
    const { UNSAFE_getByProps } = await setup({ setCurrentUser });

    const galleryIcon = UNSAFE_getByProps({ name: 'image' });
    await waitFor(() => fireEvent.press(galleryIcon.parent.parent));

    await waitFor(() => {
      expect(UserDataAccess.updatePhoto).toHaveBeenCalledWith(
        expect.objectContaining({ photo: 'file://gallery' }),
      );
      expect(setCurrentUser).toHaveBeenCalledWith(
        expect.objectContaining({ photo: 'file://gallery' }),
      );
    });
  });

  it('should not crash when getUser fails', async () => {
    UserDataAccess.getUser.mockRejectedValueOnce(new Error('boom'));
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});

    const { getByPlaceholderText } = render(Profile, {
      currentUser: { id: 1 },
    });

    await waitFor(() =>
      expect(
        getByPlaceholderText(labels.insertName.toUpperCase()),
      ).toBeTruthy(),
    );
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });
});
