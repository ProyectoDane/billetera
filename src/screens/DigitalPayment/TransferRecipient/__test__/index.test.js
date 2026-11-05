import { render, fireEvent } from '../../../../utils/test-utils';

import TransferRecipient from '../index';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

const routeParams = {
  cbuOrAlias: 'juan.perez.mp',
  recipientCBU: '0000003100010000000001',
  recipientName: 'JUAN PEREZ',
  recipientCUIT: '20-12345678-9',
  originAccountNumber: '2643000900010358135019',
  settings: { merchantName: 'Supermercado Ramón' },
};

describe('Should render TransferRecipient screen', () => {
  it('Should render the header title', () => {
    const { getByText } = render(TransferRecipient, null, routeParams);

    expect(getByText('TRANSFERIR DINERO')).toBeTruthy();
  });

  it('Should render the recipient data from route params', () => {
    const { getByText } = render(TransferRecipient, null, routeParams);

    expect(getByText('NOMBRE')).toBeTruthy();
    expect(getByText('JUAN PEREZ')).toBeTruthy();
    expect(getByText('CBU')).toBeTruthy();
    expect(getByText('0000003100010000000001')).toBeTruthy();
    expect(getByText('ENTIDAD')).toBeTruthy();
    expect(getByText('Banco de la Nación Argentina')).toBeTruthy();
    expect(getByText('CUIT')).toBeTruthy();
    expect(getByText('20-12345678-9')).toBeTruthy();
  });

  it('Should render the SIGUIENTE button', () => {
    const { getByText } = render(TransferRecipient, null, routeParams);

    expect(getByText('SIGUIENTE')).toBeTruthy();
  });

  it('Should navigate to TransferAmount with the recipient data when pressing SIGUIENTE', () => {
    const { getByText, navigation } = render(TransferRecipient, null, routeParams);

    fireEvent.press(getByText('SIGUIENTE'));

    expect(navigation.navigate).toHaveBeenCalledWith('TransferAmount', {
      recipientCBU: routeParams.recipientCBU,
      recipientName: routeParams.recipientName,
      recipientCUIT: routeParams.recipientCUIT,
      originAccountNumber: routeParams.originAccountNumber,
      settings: routeParams.settings,
    });
  });

  it('Should call navigation.goBack when pressing the back button', () => {
    const { getByText, navigation } = render(TransferRecipient, null, routeParams);

    fireEvent.press(getByText('‹'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('Should render without crashing when there are no route params', () => {
    const { getByText, queryByText } = render(TransferRecipient);

    expect(getByText('TRANSFERIR DINERO')).toBeTruthy();
    expect(getByText('Banco de la Nación Argentina')).toBeTruthy();
    // Values with no data should render as empty text nodes, not crash.
    expect(queryByText('JUAN PEREZ')).toBeNull();
  });
});
