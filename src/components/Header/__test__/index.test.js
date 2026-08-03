import { fireEvent, render } from 'test-utils';
import { TouchableOpacity } from 'react-native';

import Header from '..';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});

describe('Should render Header', () => {
  beforeEach(() => jest.clearAllMocks());

  it('Should display the given title', () => {
    const { getByText } = render(Header, undefined, undefined, { title: 'MI BILLETERA' });

    expect(getByText('MI BILLETERA')).toBeTruthy();
  });

  it('Should render back and home buttons by default', () => {
    const { getByText } = render(Header, undefined, undefined, {});

    expect(getByText('‹')).toBeTruthy();
  });

  it('Should not render the back button when showBackButton is false', () => {
    const { queryByText } = render(Header, undefined, undefined, { showBackButton: false });

    expect(queryByText('‹')).toBeNull();
  });

  it('Should not render the home button when showHomeButton is false', () => {
    const { UNSAFE_queryAllByProps } = render(Header, undefined, undefined, {
      showHomeButton: false,
    });

    // HomeIcon svg mock renders as a View with width/height 18
    expect(UNSAFE_queryAllByProps({ width: 18, height: 18 })).toHaveLength(0);
  });

  it('Should call navigation.goBack when back button pressed without onBackPress', () => {
    const { getByText, navigation } = render(Header, undefined, undefined, {});

    fireEvent.press(getByText('‹'));
    expect(navigation.goBack).toHaveBeenCalledTimes(1);
  });

  it('Should call custom onBackPress when provided', () => {
    const onBackPress = jest.fn();
    const { getByText, navigation } = render(Header, undefined, undefined, { onBackPress });

    fireEvent.press(getByText('‹'));
    expect(onBackPress).toHaveBeenCalledTimes(1);
    expect(navigation.goBack).not.toHaveBeenCalled();
  });

  it('Should call navigation.navigate to Home when home button pressed without onHomePress', () => {
    const { UNSAFE_getAllByType, navigation } = render(Header, undefined, undefined, {});

    // with defaults, touchables are: back button, home button (in that order)
    const touchables = UNSAFE_getAllByType(TouchableOpacity);
    fireEvent.press(touchables[touchables.length - 1]);

    expect(navigation.navigate).toHaveBeenCalledWith('Home');
  });

  it('Should call custom onHomePress when provided instead of navigating', () => {
    const onHomePress = jest.fn();
    const { UNSAFE_getAllByType, navigation } = render(Header, undefined, undefined, {
      onHomePress,
    });

    const touchables = UNSAFE_getAllByType(TouchableOpacity);
    fireEvent.press(touchables[touchables.length - 1]);

    expect(onHomePress).toHaveBeenCalledTimes(1);
    expect(navigation.navigate).not.toHaveBeenCalled();
  });

  it('Should render the menu button and call onMenuPress when provided', () => {
    const onMenuPress = jest.fn();
    const { getByLabelText } = render(Header, undefined, undefined, { onMenuPress });

    const menuButton = getByLabelText('Opciones de la simulación');
    fireEvent.press(menuButton);
    expect(onMenuPress).toHaveBeenCalledTimes(1);
  });

  it('Should not render the menu button when onMenuPress is not provided', () => {
    const { queryByLabelText } = render(Header, undefined, undefined, {});

    expect(queryByLabelText('Opciones de la simulación')).toBeNull();
  });
});
