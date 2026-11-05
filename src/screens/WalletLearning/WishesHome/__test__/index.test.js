import { render, fireEvent } from '../../../../utils/test-utils';

import WishesHome from '../index';
import { NAVIGATION_TITLE } from '../../../../constants';

describe('Should render WishesHome screen', () => {
  it('Should render both menu options and the informative text', () => {
    const { getByText } = render(WishesHome);

    expect(getByText('TUS AHORROS SIRVEN PARA PAGAR TUS DESEOS')).toBeTruthy();
    expect(getByText('MIS DESEOS')).toBeTruthy();
    expect(getByText('MIS DESEOS CUMPLIDOS')).toBeTruthy();
  });

  it('Should navigate to the wishes screen', () => {
    const { getByText, navigation } = render(WishesHome);

    fireEvent.press(getByText('MIS DESEOS'));

    expect(navigation.navigate).toHaveBeenCalledWith(NAVIGATION_TITLE.WISHES);
  });

  it('Should navigate to the fulfilled wishes screen', () => {
    const { getByText, navigation } = render(WishesHome);

    fireEvent.press(getByText('MIS DESEOS CUMPLIDOS'));

    expect(navigation.navigate).toHaveBeenCalledWith(NAVIGATION_TITLE.WISHES_FULLFILLED);
  });
});
