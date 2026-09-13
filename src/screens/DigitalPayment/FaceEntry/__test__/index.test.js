/* eslint-disable import/namespace */
import { render, fireEvent, waitFor, act } from '../../../../utils/test-utils';
import * as CameraModule from 'expo-camera';

import FaceEntry from '../FaceEntry';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

describe('FaceEntry screen', () => {
  afterEach(() => {
    // Restore the default hook shape (jest-setup.js) since a few tests below
    // override it with `mockReturnValue` (which persists across re-renders,
    // unlike `mockReturnValueOnce`).
    CameraModule.useCameraPermissions.mockReturnValue([
      { granted: true },
      jest.fn().mockResolvedValue({ granted: true }),
    ]);
    jest.clearAllMocks();
    CameraModule.useCameraPermissions.mockReturnValue([
      { granted: true },
      jest.fn().mockResolvedValue({ granted: true }),
    ]);
  });

  it('should render the title and action buttons', () => {
    const { getByText } = render(FaceEntry);

    expect(getByText('Posicioná tu rostro en el cuadro')).toBeTruthy();
    expect(getByText('ACCEDER')).toBeTruthy();
    expect(getByText('CANCELAR')).toBeTruthy();
  });

  it('should call navigation.goBack when pressing CANCELAR', () => {
    const { getByText, navigation } = render(FaceEntry);

    fireEvent.press(getByText('CANCELAR'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('should simulate a scan and eventually navigate back on success', async () => {
    const { getByText, navigation } = render(FaceEntry);

    fireEvent.press(getByText('ACCEDER'));

    await waitFor(() => expect(getByText('Autenticado')).toBeTruthy(), { timeout: 3000 });
    await waitFor(() => expect(navigation.goBack).toHaveBeenCalled(), { timeout: 3000 });
  });

  it('should show denied-permission text when hook permission status is not granted', () => {
    // Default global mock resolves { granted: true } (no `status` field), so
    // FaceEntry's `hookPermission.status === 'granted'` check evaluates to
    // false, exercising the "denied" branch of the fallback UI.
    const { getByText } = render(FaceEntry);

    expect(
      getByText('Permisos de cámara denegados. Activá la cámara para usar la simulación.'),
    ).toBeTruthy();
    expect(getByText('Reintentar permisos')).toBeTruthy();
  });

  it('should mark permission granted when hookPermission.status is "granted"', () => {
    CameraModule.useCameraPermissions.mockReturnValue([
      { status: 'granted' },
      jest.fn(),
    ]);

    const { queryByText } = render(FaceEntry);

    // Once granted (and the camera component resolves), the denied-permission
    // text should no longer be shown.
    expect(
      queryByText('Permisos de cámara denegados. Activá la cámara para usar la simulación.'),
    ).toBeNull();
  });

  it('should request camera permission via fallback path when no hook permission is available', async () => {
    CameraModule.useCameraPermissions.mockReturnValue([null, jest.fn()]);
    CameraModule.requestCameraPermissionsAsync = jest
      .fn()
      .mockResolvedValueOnce({ status: 'denied' });

    const { getByText } = render(FaceEntry);

    await waitFor(() =>
      expect(
        getByText('Permisos de cámara denegados. Activá la cámara para usar la simulación.'),
      ).toBeTruthy(),
    );

    delete CameraModule.requestCameraPermissionsAsync;
  });

  it('should grant permission when pressing "Reintentar permisos" and the request succeeds', async () => {
    CameraModule.useCameraPermissions.mockReturnValue([{ status: 'denied' }, jest.fn()]);
    CameraModule.requestCameraPermissionsAsync = jest
      .fn()
      .mockResolvedValue({ status: 'granted' });

    const { getByText, queryByText } = render(FaceEntry);

    expect(getByText('Reintentar permisos')).toBeTruthy();

    await act(async () => {
      fireEvent.press(getByText('Reintentar permisos'));
    });

    await waitFor(() =>
      expect(
        queryByText('Permisos de cámara denegados. Activá la cámara para usar la simulación.'),
      ).toBeNull(),
    );

    delete CameraModule.requestCameraPermissionsAsync;
  });

  it('should keep permission denied when the request throws', async () => {
    CameraModule.useCameraPermissions.mockReturnValue([{ status: 'denied' }, jest.fn()]);
    CameraModule.requestCameraPermissionsAsync = jest
      .fn()
      .mockRejectedValue(new Error('boom'));

    const { getByText } = render(FaceEntry);

    await act(async () => {
      fireEvent.press(getByText('Reintentar permisos'));
    });

    expect(
      getByText('Permisos de cámara denegados. Activá la cámara para usar la simulación.'),
    ).toBeTruthy();

    delete CameraModule.requestCameraPermissionsAsync;
  });

  it('should render the live CameraComponent and auto-succeed on a long hold, then navigate back', async () => {
    CameraModule.useCameraPermissions.mockReturnValue([{ status: 'granted' }, jest.fn()]);
    // `View` from react-native is a forwardRef object (not typeof 'function'),
    // so FaceEntry's `cameraAvailable` check would be false with the default
    // mock. Use a plain function component so the live-camera branch renders.
    const FakeCamera = (props) => require('react').createElement('CameraViewMock', props);
    CameraModule.CameraView = FakeCamera;

    const { UNSAFE_root, getByText, navigation } = render(FaceEntry);

    const pressable = UNSAFE_root.find((node) => !!(node.props && node.props.onPressIn));

    await act(async () => {
      pressable.props.onPressIn();
    });

    await waitFor(() => expect(getByText('Autenticado')).toBeTruthy(), { timeout: 2000 });
    await waitFor(() => expect(navigation.goBack).toHaveBeenCalled(), { timeout: 2000 });

    delete CameraModule.CameraView;
  });

  it('should cancel the hold timer when releasing the press before the threshold', async () => {
    CameraModule.useCameraPermissions.mockReturnValue([{ status: 'granted' }, jest.fn()]);
    const FakeCamera = (props) => require('react').createElement('CameraViewMock', props);
    CameraModule.CameraView = FakeCamera;

    const { UNSAFE_root, queryByText } = render(FaceEntry);

    const pressable = UNSAFE_root.find((node) => !!(node.props && node.props.onPressIn));

    await act(async () => {
      pressable.props.onPressIn();
      pressable.props.onPressOut();
    });

    // Releasing early should not trigger auto-success.
    expect(queryByText('Autenticado')).toBeNull();

    delete CameraModule.CameraView;
  });
});

