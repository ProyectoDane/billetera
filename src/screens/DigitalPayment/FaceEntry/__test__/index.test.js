import { render, fireEvent, waitFor, act } from '../../../../utils/test-utils';
import * as CameraModule from 'expo-camera';

import FaceEntry from '../FaceEntry';

const DENIED = 'Permisos de cámara denegados. Activá la cámara para usar la simulación.';

const mockPermission = (permission, request = jest.fn().mockResolvedValue(permission)) =>
  CameraModule.useCameraPermissions.mockReturnValue([permission, request]);

describe('FaceEntry screen', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockPermission({ granted: true });
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.useRealTimers();
  });

  it('renders the title and both actions', () => {
    const { getByText } = render(FaceEntry);

    expect(getByText('Posicioná tu rostro en el cuadro')).toBeTruthy();
    expect(getByText('ACCEDER')).toBeTruthy();
    expect(getByText('CANCELAR')).toBeTruthy();
  });

  it('goes back on CANCELAR', () => {
    const { getByText, navigation } = render(FaceEntry);

    fireEvent.press(getByText('CANCELAR'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('simulates a scan on ACCEDER and leaves once authenticated', () => {
    const { getByText, navigation } = render(FaceEntry);

    fireEvent.press(getByText('ACCEDER'));
    expect(getByText('Escaneando...')).toBeTruthy();

    act(() => jest.advanceTimersByTime(700));
    expect(getByText('Autenticado')).toBeTruthy();

    act(() => jest.advanceTimersByTime(700));
    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('shows the live camera when permission is granted', () => {
    const { UNSAFE_root, queryByText } = render(FaceEntry);

    expect(UNSAFE_root.find((node) => node.props.facing === 'front')).toBeTruthy();
    expect(queryByText(DENIED)).toBeNull();
  });

  it('accepts a status-shaped permission as granted', () => {
    mockPermission({ status: 'granted' });

    const { queryByText } = render(FaceEntry);

    expect(queryByText(DENIED)).toBeNull();
  });

  it('shows the fallback and the denied message without permission', () => {
    mockPermission({ granted: false, status: 'denied' });

    const { getByText } = render(FaceEntry);

    expect(getByText(DENIED)).toBeTruthy();
    expect(getByText('Reintentar permisos')).toBeTruthy();
  });

  it('asks the hook to request permission again on "Reintentar permisos"', async () => {
    const request = jest.fn().mockResolvedValue({ granted: true });
    mockPermission({ granted: false }, request);

    const { getByText } = render(FaceEntry);
    await act(async () => {
      fireEvent.press(getByText('Reintentar permisos'));
    });

    expect(request).toHaveBeenCalled();
  });

  it('keeps the denied message when the request throws', async () => {
    mockPermission({ granted: false }, jest.fn().mockRejectedValue(new Error('boom')));

    const { getByText } = render(FaceEntry);
    await act(async () => {
      fireEvent.press(getByText('Reintentar permisos'));
    });

    expect(getByText(DENIED)).toBeTruthy();
  });

  it('authenticates after holding the camera preview', async () => {
    const { UNSAFE_root, getByText, navigation } = render(FaceEntry);
    const pressable = UNSAFE_root.find((node) => !!node.props.onPressIn);

    act(() => pressable.props.onPressIn());
    act(() => jest.advanceTimersByTime(700));

    expect(getByText('Autenticado')).toBeTruthy();
    act(() => jest.advanceTimersByTime(700));
    await waitFor(() => expect(navigation.goBack).toHaveBeenCalled());
  });

  it('cancels the hold when released early', () => {
    const { UNSAFE_root, queryByText } = render(FaceEntry);
    const pressable = UNSAFE_root.find((node) => !!node.props.onPressIn);

    act(() => pressable.props.onPressIn());
    act(() => jest.advanceTimersByTime(300));
    act(() => pressable.props.onPressOut());
    act(() => jest.advanceTimersByTime(700));

    expect(queryByText('Autenticado')).toBeNull();
  });
});
