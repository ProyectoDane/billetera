import { render, fireEvent } from '../../../../utils/test-utils';

import ModeSelection from '../index';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

const setup = () => render(ModeSelection);

describe('ModeSelection screen', () => {
  it('should render title and both mode options', () => {
    const { getByText } = setup();

    expect(getByText('SELECCIONA QUE DESEAS HACER')).toBeTruthy();
    expect(getByText('QUIERO APRENDER')).toBeTruthy();
    expect(getByText('QUIERO PRACTICAR')).toBeTruthy();
  });

  it('should open the "aprender" steps modal', () => {
    const { getByText, getAllByText } = setup();

    fireEvent.press(getAllByText('COMENZAR')[0]);

    expect(getByText('TE ENSEÑAMOS COMO PAGAR A TRAVÉS DE UNA APLICACIÓN EN TU CELULAR.')).toBeTruthy();
  });

  it('should navigate to MethodSelection when pressing "sign-in" step in learn modal', () => {
    const { getAllByText, getByText, navigation } = setup();

    fireEvent.press(getAllByText('COMENZAR')[0]);
    fireEvent.press(getByText('INGRESAR A LA APP'));

    expect(navigation.navigate).toHaveBeenCalledWith('MethodSelection');
  });

  it('should navigate to PaymentMethodSelection when pressing "pay" step in learn modal', () => {
    const { getAllByText, getByText, navigation } = setup();

    fireEvent.press(getAllByText('COMENZAR')[0]);
    fireEvent.press(getByText('PAGAR'));

    expect(navigation.navigate).toHaveBeenCalledWith('PaymentMethodSelection');
  });

  it('should open the "practicar" steps modal', () => {
    const { getByText, getAllByText } = setup();

    fireEvent.press(getAllByText('COMENZAR')[1]);

    expect(getByText('ELEGÍ QUÉ QUERÉS SIMULAR.')).toBeTruthy();
  });

  it('should navigate to PracticeNavigation when pressing "sign-in" step in practice modal', () => {
    const { getAllByText, getByText, navigation } = setup();

    fireEvent.press(getAllByText('COMENZAR')[1]);
    fireEvent.press(getByText('INGRESAR A LA APP'));

    expect(navigation.navigate).toHaveBeenCalledWith('PracticeNavigation');
  });

  it('should navigate to PaymentMethodSelection with practiceMode when pressing "pay" step in practice modal', () => {
    const { getAllByText, getByText, navigation } = setup();

    fireEvent.press(getAllByText('COMENZAR')[1]);
    fireEvent.press(getByText('REALIZAR UN PAGO'));

    expect(navigation.navigate).toHaveBeenCalledWith('PaymentMethodSelection', { practiceMode: true });
  });
});
