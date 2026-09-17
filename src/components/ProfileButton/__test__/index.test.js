import { render, fireEvent } from 'test-utils';

import ProfileButton from '..';
import { SCREEN_NAME } from '../../../constants';
import { colors } from '../../../theme';

const mockedNavigation = jest.fn();
const mockedUseRoute = jest.fn(() => ({ name: 'CALCULADORA' }));

jest.mock('expo-router/react-navigation', () => {
  const actual = jest.requireActual('expo-router/react-navigation');
  return {
    ...actual,
    useRoute: () => mockedUseRoute(),
    useNavigation: jest.fn(() => ({ navigate: mockedNavigation })),
  };
});

const setup = (props) =>
  render(
    ProfileButton,
    undefined,
    undefined,
    { sizeIcon: 40, colorIcon: colors.brandDark, ...props },
    undefined,
    undefined,
  );

describe('Should render ProfileButton', () => {
  beforeEach(() => jest.clearAllMocks());
  it('Should find ID Button', () => {
    const { getByLabelText } = setup();

    expect(getByLabelText(/boton de perfil/i)).toBeTruthy();
  });
  it('Should change color and size', () => {
    const { getByLabelText } = setup();

    const button = getByLabelText(/boton de perfil/i);

    expect(button.props.style.color).toBe(colors.brandDark);
    expect(button.props.size).toBe(40);
  });
  it('Should navigate to Profile Screen', () => {
    const { getByLabelText } = setup();

    const button = getByLabelText(/boton de perfil/i);

    fireEvent.press(button);

    expect(mockedNavigation).toHaveBeenCalledTimes(1);
    expect(mockedNavigation).toHaveBeenCalledWith(SCREEN_NAME.PROFILE);
  });

  it('Should render an Image when currentUser has a photo', () => {
    const { UNSAFE_getByType } = render(
      ProfileButton,
      { currentUser: { photo: 'https://example.com/photo.png' } },
      undefined,
      { sizeIcon: 40, colorIcon: colors.brandDark },
      undefined,
      undefined,
    );

    const image = UNSAFE_getByType(require('react-native').Image);
    expect(image.props.source).toEqual({ uri: 'https://example.com/photo.png' });
  });

  it('Should render nothing when the current route is the Profile screen', () => {
    mockedUseRoute.mockReturnValueOnce({ name: SCREEN_NAME.PROFILE });
    const { queryByLabelText } = setup();

    expect(queryByLabelText(/boton de perfil/i)).toBeNull();
  });

  it('Should use the default sizeIcon and colorIcon when none are provided', () => {
    const { getByLabelText } = render(
      ProfileButton,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
    );

    const button = getByLabelText(/boton de perfil/i);
    expect(button.props.style.color).toBe(colors.white);
    expect(button.props.size).toBe(24);
  });
});
