import { render, fireEvent, waitFor } from '../../../../utils/test-utils';
import { Alert } from 'react-native';

import MyWishes from '../index';
import * as WishDataAccess from '../../../../dataAccess/Wish';

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useIsFocused: () => true,
}));

const mockWishes = [
  { id: 1, name: 'BICICLETA', value: 3000, icon: 'bicycle', done: 0, userId: 1 },
  { id: 2, name: 'JUGUETE', value: 1000, icon: 'car', done: 0, userId: 1 },
];

const setup = async () => {
  const utils = render(MyWishes, undefined, undefined, undefined, { dispatch: jest.fn() });
  await waitFor(() => expect(utils.getByText(/bicicleta/i)).toBeTruthy());
  return utils;
};

describe('Should render MyWishes screen', () => {
  beforeEach(() => {
    jest.spyOn(WishDataAccess, 'getAllWish').mockResolvedValue(mockWishes);
    jest.spyOn(WishDataAccess, 'fulfillWish').mockResolvedValue();
    jest.spyOn(WishDataAccess, 'deleteWish').mockResolvedValue();
  });

  afterEach(() => {
    WishDataAccess.getAllWish.mockRestore();
    WishDataAccess.fulfillWish.mockRestore();
    WishDataAccess.deleteWish.mockRestore();
  });

  describe('Generals', () => {
    it('Should render button AGREGAR DESEO', async () => {
      const { getByText } = await setup();

      expect(getByText(/agregar deseo/i)).toBeTruthy();
    });
    it('Should navigate to NewWish screen', async () => {
      const { getByText, navigation } = await setup();
      const button = getByText('AGREGAR DESEO');

      fireEvent.press(button);
      expect(navigation.navigate).toHaveBeenCalledWith('NewWish');
    });
    it('Should render every wish from the list', async () => {
      const { getByText } = await setup();

      expect(getByText(/bicicleta/i)).toBeTruthy();
      expect(getByText(/juguete/i)).toBeTruthy();
    });
  });

  describe('Component ItemWish', () => {
    it('Should press the edit button and navigate to "NewWish"', async () => {
      const { getAllByText, navigation } = await setup();

      const editBtn = getAllByText('EDITAR')[0];
      fireEvent.press(editBtn);

      expect(navigation.navigate).toHaveBeenCalledWith('NewWish', {
        name: 'BICICLETA',
        value: '3000',
        icon: 'bicycle',
        wishId: 1,
        done: 0,
      });
    });
    it('Should press the delete button and show a confirmation alert', async () => {
      const { getAllByText } = await setup();

      const deleteBtn = getAllByText('ELIMINAR')[0];
      fireEvent.press(deleteBtn);

      expect(Alert.alert).toHaveBeenCalledWith(
        '',
        'QUERES ELIMINAR EL DESEO?',
        expect.any(Array),
      );
    });
    it('Should press the achieve button and show a confirmation alert', async () => {
      const { getAllByText } = await setup();

      const achieveBtn = getAllByText('CUMPLIR')[0];
      fireEvent.press(achieveBtn);

      expect(Alert.alert).toHaveBeenCalledWith(
        '¡FELICIDADES!',
        'ACORDATE DE MODIFICAR EL SALDO DE "MIS AHORROS"',
        expect.any(Array),
      );
    });

    it('Should fulfill the wish, refresh the list, and navigate when CONTINUAR is confirmed', async () => {
      const { getAllByText, navigation } = await setup();

      const achieveBtn = getAllByText('CUMPLIR')[0];
      fireEvent.press(achieveBtn);

      const lastCallButtons = Alert.alert.mock.calls[Alert.alert.mock.calls.length - 1][2];
      const continuarButton = lastCallButtons.find((btn) => btn.text === 'CONTINUAR');

      await continuarButton.onPress();

      expect(WishDataAccess.fulfillWish).toHaveBeenCalledWith(1);
      expect(navigation.dispatch).toHaveBeenCalled();
    });

    it('Should delete the wish and refresh the list when SI is confirmed', async () => {
      const { getAllByText } = await setup();

      const deleteBtn = getAllByText('ELIMINAR')[0];
      fireEvent.press(deleteBtn);

      const lastCallButtons = Alert.alert.mock.calls[Alert.alert.mock.calls.length - 1][2];
      const siButton = lastCallButtons.find((btn) => btn.text === 'SI');

      await siButton.onPress();

      expect(WishDataAccess.deleteWish).toHaveBeenCalledWith(1);
    });
  });
});
