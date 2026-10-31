import { render, fireEvent } from '../../../../utils/test-utils';
import { StyleSheet } from 'react-native';
import { SafeAreaInsetsContext, setMockModalInsets } from 'react-native-safe-area-context';

import MethodInfo from '../index';

jest.mock('react-native-safe-area-context', () =>
  require('../../../../utils/mockModalSafeArea').default(),
);

describe('MethodInfo screen', () => {
  afterEach(() => setMockModalInsets({}));

  it.each([0, 48])('keeps help above a %ipt modal navigation bar, independently of screen insets', (bottom) => {
    setMockModalInsets({ bottom, left: 12, right: 8 });
    const Screen = (props) => (
      <SafeAreaInsetsContext.Provider value={{ top: 24, bottom: 96, left: 0, right: 0 }}>
        <MethodInfo {...props} />
      </SafeAreaInsetsContext.Provider>
    );
    const { getByText, getByTestId, queryByText } = render(Screen, undefined, { selectedMethod: 'face' });

    fireEvent.press(getByText('AYUDA'));

    const sheet = StyleSheet.flatten(getByTestId('help-modal-sheet').props.style);
    expect(sheet.paddingBottom).toBe(bottom);
    expect(sheet.paddingLeft).toBe(12);
    expect(sheet.paddingRight).toBe(8);

    fireEvent.press(getByText('ENTENDIDO'));
    expect(queryByText('ENTENDIDO')).toBeNull();
  });

  it('should default to pin method when no params are provided', () => {
    const { getByText } = render(MethodInfo);

    expect(getByText('INGRESAR CON PIN')).toBeTruthy();
    expect(getByText('ESCRIBÍ EL NÚMERO DE TU PIN.')).toBeTruthy();
  });

  it('should render pattern method info', () => {
    const { getByText } = render(MethodInfo, undefined, { selectedMethod: 'pattern' });

    expect(getByText('INGRESAR CON PATRÓN')).toBeTruthy();
    expect(getByText('DIBUJÁ EL PATRÓN EN LA PANTALLA.')).toBeTruthy();
  });

  it('should render fingerprint method info without help button (empty helpContent)', () => {
    const { getByText, queryByText } = render(MethodInfo, undefined, { selectedMethod: 'fingerprint' });

    expect(getByText('INGRESAR CON TU HUELLA')).toBeTruthy();
    expect(queryByText('AYUDA')).toBeNull();
  });

  it('should render face method info with help button', () => {
    const { getByText } = render(MethodInfo, undefined, { selectedMethod: 'face' });

    expect(getByText('INGRESAR CON RECONOCIMIENTO FACIAL')).toBeTruthy();
    expect(getByText('AYUDA')).toBeTruthy();
  });

  it('switches method in place, without remounting the screen', () => {
    const { getByText, navigation } = render(
      MethodInfo,
      undefined,
      { selectedMethod: 'pin' },
      undefined,
      { replace: jest.fn() },
    );

    fireEvent.press(getByText('Patrón'));

    expect(getByText('INGRESAR CON PATRÓN')).toBeTruthy();
    // Remounting would reset the horizontal tab scroll back to the start.
    expect(navigation.replace).not.toHaveBeenCalled();
  });

  it('should navigate to PinEntry when pressing PROBAR', () => {
    const { getByText, navigation } = render(MethodInfo, undefined, { selectedMethod: 'pin' });

    fireEvent.press(getByText('PROBAR'));

    expect(navigation.navigate).toHaveBeenCalledWith('PinEntry');
  });

  it('should navigate to PatternEntry when pressing PROBAR in pattern method', () => {
    const { getByText, navigation } = render(MethodInfo, undefined, { selectedMethod: 'pattern' });

    fireEvent.press(getByText('PROBAR'));

    expect(navigation.navigate).toHaveBeenCalledWith('PatternEntry');
  });

  it('should open the help modal for pin method', () => {
    const { getByText } = render(MethodInfo, undefined, { selectedMethod: 'pin' });

    fireEvent.press(getByText('AYUDA'));

    expect(
      getByText('ESTE NÚMERO ES EL QUE UTILIZÁS PARA INGRESAR EN TU CELULAR O EL QUE CREASTE CON EL USUARIO.'),
    ).toBeTruthy();
  });

  it('should call goBack when pressing the back button', () => {
    const { UNSAFE_getAllByType, navigation } = render(MethodInfo, undefined, { selectedMethod: 'pin' });
    // Header back button is invoked via onBackPress prop; simulate via navigation directly is enough,
    // but we can also confirm goBack wiring works when triggered by Header's back button press.
    const { TouchableOpacity } = require('react-native');
    const backButtons = UNSAFE_getAllByType(TouchableOpacity);
    fireEvent.press(backButtons[0]);

    expect(navigation.goBack).toHaveBeenCalled();
  });
});
