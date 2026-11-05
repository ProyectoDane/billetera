import { render, fireEvent } from '../../../../utils/test-utils';

import PaymentMethodSelection from '../index';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

const setup = (routeParams) => render(PaymentMethodSelection, undefined, routeParams);

describe('PaymentMethodSelection screen', () => {
  it('should render the title and both payment options', () => {
    const { getByText } = setup();

    expect(getByText('PODÉS PAGAR A TRAVÉS DE:')).toBeTruthy();
    expect(getByText('CÓDIGO QR')).toBeTruthy();
    expect(getByText('TRANSFERENCIA')).toBeTruthy();
  });

  it('should render the help tip message', () => {
    const { getByText } = setup();

    expect(getByText('¿NECESITAS AYUDA?')).toBeTruthy();
  });

  it('should call navigation.goBack when the back button is pressed', () => {
    const { getByText, navigation } = setup();

    fireEvent.press(getByText('‹'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  describe('Non-practice mode (practiceMode is falsy or absent)', () => {
    it('should navigate to "QRPaymentFlow" when pressing "CÓDIGO QR"', () => {
      const { getByText, navigation } = setup();

      fireEvent.press(getByText('CÓDIGO QR'));

      expect(navigation.navigate).toHaveBeenCalledWith('QRPaymentFlow');
    });

    it('should navigate to "TransferPaymentFlow" when pressing "TRANSFERENCIA"', () => {
      const { getByText, navigation } = setup();

      fireEvent.press(getByText('TRANSFERENCIA'));

      expect(navigation.navigate).toHaveBeenCalledWith('TransferPaymentFlow');
    });
  });

  describe('Practice mode (route.params.practiceMode === true)', () => {
    it('should navigate to "QRPayFlowSelection" when pressing "CÓDIGO QR"', () => {
      const { getByText, navigation } = setup({ practiceMode: true });

      fireEvent.press(getByText('CÓDIGO QR'));

      expect(navigation.navigate).toHaveBeenCalledWith('QRPayFlowSelection');
    });

    it('should navigate to "TransferAliasEntry" when pressing "TRANSFERENCIA"', () => {
      const { getByText, navigation } = setup({ practiceMode: true });

      fireEvent.press(getByText('TRANSFERENCIA'));

      expect(navigation.navigate).toHaveBeenCalledWith('TransferAliasEntry');
    });
  });
});
