import { render, fireEvent } from '../../../../utils/test-utils';
import { Alert } from 'react-native';

import QRPayFlowSelection from '../index';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

const setup = () => render(QRPayFlowSelection);

describe('QRPayFlowSelection screen', () => {
  afterEach(() => {
    Alert.alert.mockClear();
  });

  it('should render the title and both flow options', () => {
    const { getByText } = setup();

    expect(getByText('ELEGÍ CÓMO QUERÉS PRACTICAR')).toBeTruthy();
    expect(getByText('SALDO YA CARGADO')).toBeTruthy();
    expect(getByText('El comercio ya tiene el monto a cobrar.')).toBeTruthy();
    expect(getByText('INGRESAR MONTO')).toBeTruthy();
    expect(getByText('Vos escribís el monto que vas a pagar.')).toBeTruthy();
  });

  it('should navigate to QRPayScan with flowType "fixed" when selecting "SALDO YA CARGADO"', () => {
    const { getByText, navigation } = setup();

    fireEvent.press(getByText('SALDO YA CARGADO'));

    expect(navigation.navigate).toHaveBeenCalledWith('QRPayScan', { flowType: 'fixed' });
  });

  it('should navigate to QRPayScan with flowType "manual" when selecting "INGRESAR MONTO"', () => {
    const { getByText, navigation } = setup();

    fireEvent.press(getByText('INGRESAR MONTO'));

    expect(navigation.navigate).toHaveBeenCalledWith('QRPayScan', { flowType: 'manual' });
  });

  it('should navigate back when pressing the back button', () => {
    const { getByText, navigation } = setup();

    fireEvent.press(getByText('‹'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('should show simulation options alert when pressing the menu button', () => {
    const { getByLabelText } = setup();

    fireEvent.press(getByLabelText('Opciones de la simulación'));

    expect(Alert.alert).toHaveBeenCalledWith(
      'Opciones de la simulación',
      undefined,
      expect.arrayContaining([
        expect.objectContaining({ text: 'Configurar simulación' }),
        expect.objectContaining({ text: 'Cancelar', style: 'cancel' }),
      ]),
    );
  });

  it('should navigate to PaymentSimulationSettings when choosing "Configurar simulación"', () => {
    const { getByLabelText, navigation } = setup();

    fireEvent.press(getByLabelText('Opciones de la simulación'));

    const options = Alert.alert.mock.calls[0][2];
    const configureOption = options.find((o) => o.text === 'Configurar simulación');
    configureOption.onPress();

    expect(navigation.navigate).toHaveBeenCalledWith('PaymentSimulationSettings');
  });

  it('should render the practice tip message', () => {
    const { getByText } = setup();

    expect(getByText('¿NECESITAS AYUDA?')).toBeTruthy();
    expect(
      getByText('ESTE ES UN PAGO DE PRÁCTICA: NO SE VA A DESCONTAR DINERO DE TU BILLETERA.'),
    ).toBeTruthy();
  });

  it('should apply the pressed style to both option cards when pressed is true', () => {
    const { UNSAFE_root } = setup();

    const pressables = UNSAFE_root.findAll(
      (node) => node.type === 'Pressable' || (node.props && typeof node.props.style === 'function'),
    );

    const stylesForPressed = pressables
      .filter((node) => typeof node.props.style === 'function')
      .map((node) => node.props.style({ pressed: true }));

    expect(stylesForPressed.length).toBeGreaterThan(0);
    stylesForPressed.forEach((styleArray) => {
      expect(styleArray[1]).toBeTruthy();
    });
  });
});
