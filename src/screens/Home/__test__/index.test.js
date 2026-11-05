import { render, fireEvent } from '../../../utils/test-utils';

import Home from '../index';
import { SCREEN_NAME } from '../../../constants';

const setup = (overrides) => render(Home, overrides);

describe('Should render Home screen', () => {
  it('Should render a fallback greeting when there is no current user name', () => {
    const { getByText } = setup();

    expect(getByText('¡HOLA!')).toBeTruthy();
    expect(getByText('USUARIO')).toBeTruthy();
  });

  it("Should render the current user's name in uppercase", () => {
    const { getByText } = setup({ currentUser: { name: 'juan' } });

    expect(getByText('JUAN')).toBeTruthy();
  });

  it('Should render both module cards', () => {
    const { getAllByText } = setup();

    expect(getAllByText('COMENZAR').length).toBe(2);
    expect(getAllByText(/APRENDÉ A/).length).toBeGreaterThan(0);
  });

  it('Should navigate to DigitalPayment when the payments module button is pressed', () => {
    const { getAllByText, navigation } = setup();

    fireEvent.press(getAllByText('COMENZAR')[0]);

    expect(navigation.navigate).toHaveBeenCalledWith(SCREEN_NAME.DIGITAL_PAYMENT);
  });

  it('Should navigate to WalletLearningHome when the money learning module button is pressed', () => {
    const { getAllByText, navigation } = setup();

    fireEvent.press(getAllByText('COMENZAR')[1]);

    expect(navigation.navigate).toHaveBeenCalledWith(SCREEN_NAME.WALLET_LEARNING_HOME);
  });

  it('Should navigate to InformationNav/About when the info button is pressed', () => {
    const { UNSAFE_getByProps, navigation } = setup();

    const infoIcon = UNSAFE_getByProps({ name: 'information-circle-outline' });
    fireEvent.press(infoIcon.parent);

    expect(navigation.navigate).toHaveBeenCalledWith(SCREEN_NAME.INFORMATION_NAV, {
      screen: SCREEN_NAME.ABOUT,
    });
  });

  it('Should navigate to Profile when the profile image is pressed', () => {
    const { UNSAFE_root, navigation } = setup();

    const touchables = UNSAFE_root.findAllByProps({ activeOpacity: 0.7 });
    // the first touchable with activeOpacity 0.7 is the profile image button
    fireEvent.press(touchables[0]);

    expect(navigation.navigate).toHaveBeenCalledWith(SCREEN_NAME.PROFILE);
  });
});
