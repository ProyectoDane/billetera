import { fireEvent, render } from 'test-utils';

import CustomButton from '..';

const setup = (props) =>
  render(
    CustomButton,
    undefined,
    undefined,
    { from: 'wallet', isWallet: true, ...props },
    undefined,
    undefined,
  );
describe('Should render Custom Button', () => {
  describe('Generals', () => {
    it('Should bring a label and amount in Button', () => {
      const { getByText } = setup({ label: 'MI BILLETERA', amount: 1000 });

      expect(getByText(/mi billetera/i)).toBeTruthy();
      expect(getByText(/1\.000/i)).toBeTruthy();
    });
    it('Should find the buttons "COMPRAR" and "AGREGAR / QUITAR"', () => {
      const { getByText } = setup();

      expect(getByText(/COMPRAR/i)).toBeTruthy();
      expect(getByText(/AGREGAR/i)).toBeTruthy();
    });
  });
  describe('Navigations', () => {
    it('Should navigate to AddRemove screen', () => {
      const { getByText, navigation } = setup();

      const button = getByText('AGREGAR / QUITAR');
      fireEvent.press(button);

      expect(navigation.navigate).toBeCalledWith('AddRemove', {
        from: 'wallet',
      });
    });
    it('Should navigate to Buy screen', () => {
      const { getByText, navigation } = setup();

      const button = getByText('COMPRAR');
      fireEvent.press(button);

      expect(navigation.navigate).toBeCalledWith('WalletBuy', {
        isWallet: true,
      });
    });
    it('Should navigate to AddRemoveSavings when from is not "wallet"', () => {
      const { getByText, navigation } = setup({ from: 'savings' });

      const button = getByText('AGREGAR / QUITAR');
      fireEvent.press(button);

      expect(navigation.navigate).toBeCalledWith('AddRemoveSavings', {
        from: 'savings',
      });
    });
    it('Should navigate to SavingsBuy when isWallet is false', () => {
      const { getByText, navigation } = setup({ isWallet: false });

      const button = getByText('COMPRAR');
      fireEvent.press(button);

      expect(navigation.navigate).toBeCalledWith('SavingsBuy', {
        isWallet: false,
      });
    });
  });
});
