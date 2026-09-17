import { fireEvent, render } from 'test-utils';
import { ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';

import SingleButton from '..';
import { colors } from '../../../theme';

describe('Should render SingleButton', () => {
  it('Should render the icon and label', () => {
    const { getByText, UNSAFE_getByProps } = render(SingleButton, undefined, undefined, {
      icon: 'wallet',
      label: 'GUARDAR',
      sizeIcon: 20,
    });

    expect(getByText('GUARDAR')).toBeTruthy();
    expect(UNSAFE_getByProps({ name: 'wallet' })).toBeTruthy();
  });

  it('Should not render a label when not provided', () => {
    const { queryByText } = render(SingleButton, undefined, undefined, {
      icon: 'wallet',
      sizeIcon: 20,
    });

    expect(queryByText('GUARDAR')).toBeNull();
  });

  it('Should render a Spinner instead of icon/label when isLoading is true', () => {
    const { UNSAFE_getByType, queryByText } = render(SingleButton, undefined, undefined, {
      icon: 'wallet',
      label: 'GUARDAR',
      sizeIcon: 20,
      isLoading: true,
    });

    expect(UNSAFE_getByType(ActivityIndicator)).toBeTruthy();
    expect(queryByText('GUARDAR')).toBeNull();
  });

  it('Should call onPress when pressed', () => {
    const onPress = jest.fn();
    const { UNSAFE_getByType } = render(SingleButton, undefined, undefined, {
      icon: 'wallet',
      sizeIcon: 20,
      onPress,
    });

    fireEvent.press(UNSAFE_getByType(TouchableOpacity));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('Should be disabled when disabled prop is true', () => {
    const { UNSAFE_getByType } = render(SingleButton, undefined, undefined, {
      icon: 'wallet',
      sizeIcon: 20,
      disabled: true,
    });

    expect(UNSAFE_getByType(TouchableOpacity).props.disabled).toBe(true);
  });

  it('Should render the outline variant with primary text and icon', () => {
    const { getByText, UNSAFE_getByProps } = render(SingleButton, undefined, undefined, {
      icon: 'wallet',
      label: 'BORDE',
      sizeIcon: 20,
      variant: 'outline',
    });

    expect(StyleSheet.flatten(getByText('BORDE').props.style).color).toBe(colors.primary);
    expect(UNSAFE_getByProps({ name: 'wallet' }).props.color).toBe(colors.primary);
  });

  it('Should use custom style color for icon and label when provided', () => {
    const { getByText, UNSAFE_getByProps } = render(SingleButton, undefined, undefined, {
      icon: 'wallet',
      label: 'ROJO',
      sizeIcon: 20,
      style: { color: colors.primary },
    });

    expect(StyleSheet.flatten(getByText('ROJO').props.style).color).toBe(colors.primary);
    expect(UNSAFE_getByProps({ name: 'wallet' }).props.color).toBe(colors.primary);
  });
});
