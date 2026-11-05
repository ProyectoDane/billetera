import { render, waitFor } from '../../../../utils/test-utils';

import WishesFulfilled from '../index';
import * as WishDataAccess from '../../../../dataAccess/Wish';

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useIsFocused: () => true,
}));

const mockWishes = [
  { id: 1, name: 'BICICLETA', value: 3000, icon: 'bicycle', done: 1, userId: 1 },
  { id: 2, name: 'JUGUETE', value: 1000, icon: 'car', done: 1, userId: 1 },
];

describe('Should render WishesFulfilled screen', () => {
  afterEach(() => {
    if (WishDataAccess.getAllWish.mockRestore) WishDataAccess.getAllWish.mockRestore();
  });

  it('Should render every fulfilled wish', async () => {
    jest.spyOn(WishDataAccess, 'getAllWish').mockResolvedValue(mockWishes);

    const { getByText } = render(WishesFulfilled);

    await waitFor(() => expect(getByText(/bicicleta/i)).toBeTruthy());
    expect(getByText(/juguete/i)).toBeTruthy();
    expect(WishDataAccess.getAllWish).toHaveBeenCalledWith(true, undefined);
  });

  it('Should render the empty state message when there are no fulfilled wishes', async () => {
    jest.spyOn(WishDataAccess, 'getAllWish').mockResolvedValue([]);

    const { getByText } = render(WishesFulfilled);

    await waitFor(() =>
      expect(getByText('AUN NO TIENES DESEOS CUMPLIDOS!')).toBeTruthy(),
    );
  });
});
