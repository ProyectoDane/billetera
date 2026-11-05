import { render, fireEvent } from '../../../../utils/test-utils';

import Information from '../index';
import { SCREEN_NAME } from '../../../../constants';

describe('Should render Information screen', () => {
  it('Should render every menu option', () => {
    const { getByText } = render(Information);

    expect(getByText('SOBRE NOSOTROS')).toBeTruthy();
    expect(getByText('ENCUESTA')).toBeTruthy();
    expect(getByText('TOUR')).toBeTruthy();
  });

  it('Should render the app version', () => {
    const { getByText } = render(Information);

    expect(getByText(/Versión de la app:/)).toBeTruthy();
  });

  it('Should navigate to About screen', () => {
    const { getByText, navigation } = render(Information);

    fireEvent.press(getByText('SOBRE NOSOTROS'));

    expect(navigation.navigate).toHaveBeenCalledWith(SCREEN_NAME.ABOUT);
  });

  it('Should navigate to Survey screen', () => {
    const { getByText, navigation } = render(Information);

    fireEvent.press(getByText('ENCUESTA'));

    expect(navigation.navigate).toHaveBeenCalledWith(SCREEN_NAME.SURVEY);
  });

  it('Should navigate to Onboarding screen', () => {
    const { getByText, navigation } = render(Information);

    fireEvent.press(getByText('TOUR'));

    expect(navigation.navigate).toHaveBeenCalledWith(SCREEN_NAME.ONBOARDING_NAV);
  });
});
