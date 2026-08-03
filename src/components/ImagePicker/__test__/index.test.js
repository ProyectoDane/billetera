import { Alert } from 'react-native';
import { fireEvent, render, waitFor } from 'test-utils';
import * as ImagePickerExpo from 'expo-image-picker';

import ImagePicker from '..';
import { labels } from '../../../constants';

jest.mock('expo-image-picker', () => ({
  requestMediaLibraryPermissionsAsync: jest.fn(),
  requestCameraPermissionsAsync: jest.fn(),
  launchImageLibraryAsync: jest.fn(),
  launchCameraAsync: jest.fn(),
  MediaTypeOptions: { All: 'All' },
}));

describe('Should render ImagePicker', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Should render GALERÍA and CÁMARA options', () => {
    const { getByText } = render(ImagePicker, undefined, undefined, { setImage: jest.fn() });

    expect(getByText('GALERÍA')).toBeTruthy();
    expect(getByText('CÁMARA')).toBeTruthy();
    expect(getByText('CAMBIAR LA IMAGEN')).toBeTruthy();
  });

  it('Should alert when gallery permission is not granted', async () => {
    ImagePickerExpo.requestMediaLibraryPermissionsAsync.mockResolvedValue({ granted: false });
    const setImage = jest.fn();
    const { UNSAFE_getAllByType } = render(ImagePicker, undefined, undefined, { setImage });
    const { TouchableOpacity } = require('react-native');

    const [galleryTouchable] = UNSAFE_getAllByType(TouchableOpacity);
    fireEvent.press(galleryTouchable);

    await waitFor(() =>
      expect(Alert.alert).toHaveBeenCalledWith(labels.attention, labels.permissions.gallery),
    );
    expect(setImage).not.toHaveBeenCalled();
  });

  it('Should set the image when gallery picking succeeds', async () => {
    ImagePickerExpo.requestMediaLibraryPermissionsAsync.mockResolvedValue({ granted: true });
    ImagePickerExpo.launchImageLibraryAsync.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file://gallery.png' }],
    });
    const setImage = jest.fn();
    const { UNSAFE_getAllByType } = render(ImagePicker, undefined, undefined, { setImage });
    const { TouchableOpacity } = require('react-native');

    const [galleryTouchable] = UNSAFE_getAllByType(TouchableOpacity);
    fireEvent.press(galleryTouchable);

    await waitFor(() => expect(setImage).toHaveBeenCalledWith('file://gallery.png'));
  });

  it('Should not set the image when gallery picking is canceled', async () => {
    ImagePickerExpo.requestMediaLibraryPermissionsAsync.mockResolvedValue({ granted: true });
    ImagePickerExpo.launchImageLibraryAsync.mockResolvedValue({ canceled: true });
    const setImage = jest.fn();
    const { UNSAFE_getAllByType } = render(ImagePicker, undefined, undefined, { setImage });
    const { TouchableOpacity } = require('react-native');

    const [galleryTouchable] = UNSAFE_getAllByType(TouchableOpacity);
    fireEvent.press(galleryTouchable);

    await waitFor(() => expect(ImagePickerExpo.launchImageLibraryAsync).toHaveBeenCalled());
    expect(setImage).not.toHaveBeenCalled();
  });

  it('Should alert when camera permission is not granted', async () => {
    ImagePickerExpo.requestCameraPermissionsAsync.mockResolvedValue({ granted: false });
    const setImage = jest.fn();
    const { UNSAFE_getAllByType } = render(ImagePicker, undefined, undefined, { setImage });
    const { TouchableOpacity } = require('react-native');

    const [, cameraTouchable] = UNSAFE_getAllByType(TouchableOpacity);
    fireEvent.press(cameraTouchable);

    await waitFor(() =>
      expect(Alert.alert).toHaveBeenCalledWith(labels.attention, labels.permissions.camera),
    );
    expect(setImage).not.toHaveBeenCalled();
  });

  it('Should set the image when taking a photo succeeds', async () => {
    ImagePickerExpo.requestCameraPermissionsAsync.mockResolvedValue({ granted: true });
    ImagePickerExpo.launchCameraAsync.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file://camera.png' }],
    });
    const setImage = jest.fn();
    const { UNSAFE_getAllByType } = render(ImagePicker, undefined, undefined, { setImage });
    const { TouchableOpacity } = require('react-native');

    const [, cameraTouchable] = UNSAFE_getAllByType(TouchableOpacity);
    fireEvent.press(cameraTouchable);

    await waitFor(() => expect(setImage).toHaveBeenCalledWith('file://camera.png'));
  });

  it('Should not set the image when taking a photo is canceled', async () => {
    ImagePickerExpo.requestCameraPermissionsAsync.mockResolvedValue({ granted: true });
    ImagePickerExpo.launchCameraAsync.mockResolvedValue({ canceled: true });
    const setImage = jest.fn();
    const { UNSAFE_getAllByType } = render(ImagePicker, undefined, undefined, { setImage });
    const { TouchableOpacity } = require('react-native');

    const [, cameraTouchable] = UNSAFE_getAllByType(TouchableOpacity);
    fireEvent.press(cameraTouchable);

    await waitFor(() => expect(ImagePickerExpo.launchCameraAsync).toHaveBeenCalled());
    expect(setImage).not.toHaveBeenCalled();
  });
});
