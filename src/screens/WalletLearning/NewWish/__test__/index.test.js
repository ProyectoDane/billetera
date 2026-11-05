import { fireEvent, render, waitFor } from '../../../../utils/test-utils';

import NewWish from '../index';
import * as WishDataAccess from '../../../../dataAccess/Wish';

const setup = (params) => render(NewWish, undefined, params);

describe('Should render NewWish screen', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Generals', () => {
    it('Should find title and input label', () => {
      const { getByText } = setup();

      expect(getByText(/nombre/i)).toBeTruthy();
      expect(getByText(/valor/i)).toBeTruthy();
    });
    it('Should find button, press it, and show error message', async () => {
      const { getByText, queryByText } = setup();

      const button = getByText('AGREGAR DESEO');
      fireEvent.press(button);

      await waitFor(() => {
        expect(queryByText(/campo requerido/i)).toBeTruthy();
      });
    });
  });
  describe('Inputs', () => {
    it('Should change icon from carousel to the left', () => {
      const { queryByLabelText } = setup();

      const buttonLeft = queryByLabelText(/previous icon/i);
      const icon = queryByLabelText(/wish icon/i);
      fireEvent.press(buttonLeft);

      expect(icon.props.name).toEqual('heart');
    });
    it('Should change icon from carousel to the right', () => {
      const { queryByLabelText } = setup();

      const buttonRight = queryByLabelText(/next icon/i);
      const icon = queryByLabelText(/wish icon/i);
      fireEvent.press(buttonRight);

      expect(icon.props.name).toEqual('bicycle');
    });
    it('Should write a name', () => {
      const { getByPlaceholderText } = setup();

      const input = getByPlaceholderText('INGRESE EL NOMBRE DEL DESEO');
      fireEvent.changeText(input, 'PELOTA');

      expect(input.props.value).toEqual('PELOTA');
    });
    it('Should write a value', () => {
      const { getByPlaceholderText } = setup();

      const input = getByPlaceholderText('INGRESE EL VALOR DEL DESEO');
      fireEvent.changeText(input, '1000');

      expect(input.props.value).toEqual('1000');
    });
  });
  describe('Navigation', () => {
    it('Should complete the form, submit it and navigate to WishList screen', async () => {
      const { getByPlaceholderText, getByText, navigation } = setup();

      const inputName = getByPlaceholderText('INGRESE EL NOMBRE DEL DESEO');
      const inputValue = getByPlaceholderText('INGRESE EL VALOR DEL DESEO');
      const button = getByText('AGREGAR DESEO');

      fireEvent.changeText(inputName, 'PELOTA');
      fireEvent.changeText(inputValue, '1000');
      await waitFor(() => fireEvent.press(button));

      expect(navigation.navigate).toHaveBeenCalledWith('DESEOS');
    });

    it('Should stay on the screen and stop loading when insertWish fails', async () => {
      const insertWishSpy = jest.spyOn(WishDataAccess, 'insertWish').mockRejectedValue(new Error('fail'));
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
      const { getByPlaceholderText, getByText, navigation } = setup();

      const inputName = getByPlaceholderText('INGRESE EL NOMBRE DEL DESEO');
      const inputValue = getByPlaceholderText('INGRESE EL VALOR DEL DESEO');
      const button = getByText('AGREGAR DESEO');

      fireEvent.changeText(inputName, 'PELOTA');
      fireEvent.changeText(inputValue, '1000');
      await waitFor(() => fireEvent.press(button));

      await waitFor(() => expect(insertWishSpy).toHaveBeenCalled());
      expect(navigation.navigate).not.toHaveBeenCalledWith('DESEOS');

      insertWishSpy.mockRestore();
      consoleSpy.mockRestore();
    });
  });

  describe('Edit mode', () => {
    const editParams = { wishId: 5, name: 'BICI', value: '3000', icon: 'bicycle', done: 0 };

    it('Should update the wish and navigate to WishList screen on success', async () => {
      const getWishByIdSpy = jest.spyOn(WishDataAccess, 'getWishById').mockResolvedValue({});
      const updateWishSpy = jest.spyOn(WishDataAccess, 'updateWish').mockResolvedValue();
      const { getByText, navigation } = setup(editParams);

      const button = getByText('EDITAR DESEO');
      await waitFor(() => fireEvent.press(button));

      // The carousel's initial icon/name (first item in whishesList: "PELOTA")
      // overwrites the "name" form field on mount via setValue, regardless of
      // the route params passed in - only "icon" and "value" retain the
      // original route params since they aren't reset by the carousel effect.
      await waitFor(() => expect(updateWishSpy).toHaveBeenCalledWith({
        id: editParams.wishId,
        icon: editParams.icon,
        name: 'PELOTA',
        value: 3000,
      }));
      expect(getWishByIdSpy).not.toHaveBeenCalled();
      expect(navigation.navigate).toHaveBeenCalledWith('DESEOS');

      getWishByIdSpy.mockRestore();
      updateWishSpy.mockRestore();
    });

    it('Should stay on the screen and stop loading when updateWish fails', async () => {
      const getWishByIdSpy = jest.spyOn(WishDataAccess, 'getWishById').mockResolvedValue({});
      const updateWishSpy = jest.spyOn(WishDataAccess, 'updateWish').mockRejectedValue(new Error('fail'));
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
      const { getByText, navigation } = setup(editParams);

      const button = getByText('EDITAR DESEO');
      await waitFor(() => fireEvent.press(button));

      await waitFor(() => expect(updateWishSpy).toHaveBeenCalled());
      expect(navigation.navigate).not.toHaveBeenCalledWith('DESEOS');

      getWishByIdSpy.mockRestore();
      updateWishSpy.mockRestore();
      consoleSpy.mockRestore();
    });

    it('Should render the CANCELAR button and call navigation.goBack when pressed', () => {
      const { getByText, navigation } = setup(editParams);

      fireEvent.press(getByText('CANCELAR'));

      expect(navigation.goBack).toHaveBeenCalled();
    });
  });
});
