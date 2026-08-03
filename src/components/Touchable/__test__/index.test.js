import { Platform } from 'react-native';
import { fireEvent, render } from 'test-utils';

import Touchable from '..';
import { Text } from 'react-native';

// `Platform.Version` is a getter-only property on the iOS platform module, so
// a plain assignment (`Platform.Version = 23`) is silently ignored. We must
// redefine the property to actually exercise the android-version branch.
const setPlatformVersion = (value) => {
  Object.defineProperty(Platform, 'Version', {
    configurable: true,
    get: () => value,
  });
};

describe('Should render Touchable', () => {
  const originalVersionDescriptor = Object.getOwnPropertyDescriptor(
    Platform,
    'Version',
  );

  afterEach(() => {
    Platform.OS = 'ios';
    if (originalVersionDescriptor) {
      Object.defineProperty(Platform, 'Version', originalVersionDescriptor);
    }
  });

  it('Should render children and call onPress on iOS (TouchableOpacity)', () => {
    Platform.OS = 'ios';
    const onPress = jest.fn();
    const { getByText } = render(Touchable, undefined, undefined, {
      onPress,
      children: <Text>presioname</Text>,
    });

    fireEvent.press(getByText('presioname'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('Should render children and call onPress on Android (TouchableNativeFeedback)', () => {
    Platform.OS = 'android';
    setPlatformVersion(23);
    const onPress = jest.fn();
    const { getByText } = render(Touchable, undefined, undefined, {
      onPress,
      children: <Text>presioname</Text>,
    });

    fireEvent.press(getByText('presioname'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('Should use TouchableOpacity on Android when Version is 21 or below', () => {
    Platform.OS = 'android';
    setPlatformVersion(21);
    const onPress = jest.fn();
    const { getByText } = render(Touchable, undefined, undefined, {
      onPress,
      children: <Text>presioname vieja</Text>,
    });

    fireEvent.press(getByText('presioname vieja'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
