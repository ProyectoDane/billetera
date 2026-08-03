import { render, fireEvent, waitFor } from '../../../../utils/test-utils';
import * as LocalAuthentication from 'expo-local-authentication';

import FaceIdLogin from '../FaceIdLogin';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

describe('FaceIdLogin screen', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render title and inputs', () => {
    const { getByText, getByPlaceholderText } = render(FaceIdLogin);

    expect(getByText('Ingresá a tu billetera virtual')).toBeTruthy();
    expect(getByPlaceholderText('Ingresá tu usuario')).toBeTruthy();
    expect(getByPlaceholderText('Ingresá tu contraseña')).toBeTruthy();
  });

  it('should update username and password fields', () => {
    const { getByPlaceholderText } = render(FaceIdLogin);

    const userInput = getByPlaceholderText('Ingresá tu usuario');
    const passInput = getByPlaceholderText('Ingresá tu contraseña');
    fireEvent.changeText(userInput, 'juan');
    fireEvent.changeText(passInput, '1234');

    expect(userInput.props.value).toBe('juan');
    expect(passInput.props.value).toBe('1234');
  });

  it('should navigate to PracticeResult on successful authentication', async () => {
    LocalAuthentication.authenticateAsync.mockResolvedValue({ success: true });
    const { getByText, navigation } = render(FaceIdLogin, undefined, undefined, undefined, {
      replace: jest.fn(),
    });

    fireEvent.press(getByText('INGRESAR CON FACE ID'));

    await waitFor(() =>
      expect(navigation.replace).toHaveBeenCalledWith('PracticeResult', {
        method: 'face',
        outcome: 'success',
      }),
    );
  });

  it('should show an error message when authentication fails', async () => {
    LocalAuthentication.authenticateAsync.mockResolvedValue({ success: false, error: 'not_matched' });
    const { getByText } = render(FaceIdLogin);

    fireEvent.press(getByText('INGRESAR CON FACE ID'));

    await waitFor(() =>
      expect(getByText('No se pudo autenticar el rostro. Intentá otra vez.')).toBeTruthy(),
    );
  });

  it('should not show an error when the user cancels the prompt', async () => {
    LocalAuthentication.authenticateAsync.mockResolvedValue({ success: false, error: 'user_cancel' });
    const { getByText, queryByText } = render(FaceIdLogin);

    fireEvent.press(getByText('INGRESAR CON FACE ID'));

    await waitFor(() => expect(LocalAuthentication.authenticateAsync).toHaveBeenCalled());
    expect(queryByText('No se pudo autenticar el rostro. Intentá otra vez.')).toBeNull();
  });

  it('should show an error message when authentication throws', async () => {
    LocalAuthentication.authenticateAsync.mockRejectedValue(new Error('sensor error'));
    const { getByText } = render(FaceIdLogin);

    fireEvent.press(getByText('INGRESAR CON FACE ID'));

    await waitFor(() =>
      expect(getByText('Ocurrió un error con el sensor de reconocimiento facial.')).toBeTruthy(),
    );
  });

  it('should call navigation.goBack when pressing CERRAR', () => {
    const { getByText, navigation } = render(FaceIdLogin);

    fireEvent.press(getByText('CERRAR'));

    expect(navigation.goBack).toHaveBeenCalled();
  });
});
