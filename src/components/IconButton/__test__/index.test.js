import { fireEvent, render } from 'test-utils';
import { TouchableOpacity } from 'react-native';

import IconButton from '..';

describe('Should render IconButton', () => {
  it('Should render the icon with given name, size and color', () => {
    const { UNSAFE_getByProps } = render(IconButton, undefined, undefined, {
      icon: 'wallet',
      sizeIcon: 20,
      color: '#fff',
      backgroundColor: '#000',
    });

    const icon = UNSAFE_getByProps({ name: 'wallet' });
    expect(icon.props.size).toBe(20);
    expect(icon.props.color).toBe('#fff');
  });

  it('Should call onPress when pressed', () => {
    const onPress = jest.fn();
    const { UNSAFE_getByType } = render(IconButton, undefined, undefined, {
      icon: 'wallet',
      sizeIcon: 20,
      onPress,
    });

    const touchable = UNSAFE_getByType(TouchableOpacity);
    fireEvent.press(touchable);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
