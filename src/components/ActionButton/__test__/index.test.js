import { fireEvent, render } from 'test-utils';
import { Text } from 'react-native';

import ActionButton from '..';

describe('Should render ActionButton', () => {
  it('Should render default text COMENZAR with variant primary', () => {
    const { getByText } = render(ActionButton, undefined, undefined, {});

    expect(getByText('COMENZAR')).toBeTruthy();
  });

  it('Should render custom text', () => {
    const { getByText } = render(ActionButton, undefined, undefined, {
      text: 'ENTENDIDO',
      variant: 'primary-full',
    });

    expect(getByText('ENTENDIDO')).toBeTruthy();
  });

  it('Should call onPress when pressed and enabled', () => {
    const onPress = jest.fn();
    const { getByText } = render(ActionButton, undefined, undefined, {
      text: 'PRESIONAME',
      onPress,
    });

    fireEvent.press(getByText('PRESIONAME'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('Should not call onPress when disabled', () => {
    const onPress = jest.fn();
    const { getByText } = render(ActionButton, undefined, undefined, {
      text: 'DESHABILITADO',
      onPress,
      disabled: true,
    });

    fireEvent.press(getByText('DESHABILITADO'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('Should render iconLeft and iconRight when provided', () => {
    const { getByTestId } = render(ActionButton, undefined, undefined, {
      text: 'CON ICONOS',
      iconLeft: <Text testID="icon-left">L</Text>,
      iconRight: <Text testID="icon-right">R</Text>,
    });

    expect(getByTestId('icon-left')).toBeTruthy();
    expect(getByTestId('icon-right')).toBeTruthy();
  });

  it('Should not render icon wrappers when icons are not provided', () => {
    const { queryByTestId } = render(ActionButton, undefined, undefined, {
      text: 'SIN ICONOS',
    });

    expect(queryByTestId('icon-left')).toBeNull();
    expect(queryByTestId('icon-right')).toBeNull();
  });

  it('Should apply fullWidth style when fullWidth is true', () => {
    const { getByTestId } = render(ActionButton, undefined, undefined, {
      text: 'ANCHO COMPLETO',
      fullWidth: true,
      testID: 'full-width-button',
    });

    const button = getByTestId('full-width-button');
    const flatStyle = [].concat(button.props.style).flat().filter(Boolean);
    expect(flatStyle.some((s) => s.width === '100%')).toBe(true);
  });

  it('Should render each variant without crashing', () => {
    ['primary', 'success', 'primary-full', 'help', 'outline', 'continue', 'tertiary'].forEach(
      (variant) => {
        const { getByText, unmount } = render(ActionButton, undefined, undefined, {
          text: `VARIANTE ${variant}`,
          variant,
        });
        expect(getByText(`VARIANTE ${variant}`)).toBeTruthy();
        unmount();
      },
    );
  });
});
