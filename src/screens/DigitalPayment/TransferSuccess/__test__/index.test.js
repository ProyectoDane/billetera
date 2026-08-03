import { render, fireEvent } from '../../../../utils/test-utils';

import TransferSuccess from '../index';
import { formatNum } from '../../../../utils/functions/formatNum';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

const routeParams = {
  recipientName: 'JUAN PEREZ',
  recipientCBU: '0000003100010000000001',
  recipientCUIT: '20-12345678-9',
  amount: 5000,
  totalAmount: 5000,
  paymentMethod: { id: 'wallet', title: 'MI BILLETERA' },
};

describe('Should render TransferSuccess screen', () => {
  it('Should render the success texts and amount', () => {
    const { getByText } = render(TransferSuccess, null, routeParams);

    expect(getByText('¡LO LOGRASTE!')).toBeTruthy();
    expect(getByText('Le transferiste correctamente a JUAN PEREZ.')).toBeTruthy();
    expect(getByText(formatNum(5000))).toBeTruthy();
  });

  it('Should render $0 when no amount is provided', () => {
    const { getByText } = render(TransferSuccess, null, {});

    expect(getByText(formatNum(0))).toBeTruthy();
  });

  it('Should render the header without a back button', () => {
    const { getByText, queryByText } = render(TransferSuccess, null, routeParams);

    expect(getByText('TRANSFERIR DINERO')).toBeTruthy();
    expect(queryByText('‹')).toBeNull();
  });

  it('Should render the three action buttons', () => {
    const { getByText } = render(TransferSuccess, null, routeParams);

    expect(getByText('COMPARTIR COMPROBANTE')).toBeTruthy();
    expect(getByText('HACER OTRA TRANSFERENCIA')).toBeTruthy();
    expect(getByText('VOLVER AL INICIO')).toBeTruthy();
  });

  it('Should navigate to TransferAliasEntry when pressing "HACER OTRA TRANSFERENCIA"', () => {
    const { getByText, navigation } = render(TransferSuccess, null, routeParams);

    fireEvent.press(getByText('HACER OTRA TRANSFERENCIA'));

    expect(navigation.navigate).toBeCalledWith('TransferAliasEntry');
  });

  it('Should call navigation.popToTop when pressing "VOLVER AL INICIO"', () => {
    const { getByText, navigation } = render(TransferSuccess, null, routeParams);

    fireEvent.press(getByText('VOLVER AL INICIO'));

    expect(navigation.popToTop).toBeCalled();
  });

  it('Should not render the receipt modal content until "COMPARTIR COMPROBANTE" is pressed', () => {
    const { queryByText } = render(TransferSuccess, null, routeParams);

    expect(queryByText('COMPROBANTE DE TRANSFERENCIA')).toBeNull();
  });

  it('Should open the receipt modal with the transfer details when pressing "COMPARTIR COMPROBANTE"', () => {
    const { getByText, getAllByText } = render(TransferSuccess, null, routeParams);

    fireEvent.press(getByText('COMPARTIR COMPROBANTE'));

    expect(getByText('COMPROBANTE DE TRANSFERENCIA')).toBeTruthy();
    expect(getByText('DESTINATARIO')).toBeTruthy();
    expect(getAllByText('JUAN PEREZ').length).toBeGreaterThan(0);
    expect(getByText('CBU')).toBeTruthy();
    expect(getAllByText('0000003100010000000001').length).toBeGreaterThan(0);
    expect(getByText('CUIT')).toBeTruthy();
    expect(getAllByText('20-12345678-9').length).toBeGreaterThan(0);
    expect(getByText('MEDIO DE PAGO')).toBeTruthy();
    expect(getByText('MI BILLETERA')).toBeTruthy();
    expect(getAllByText(formatNum(5000)).length).toBeGreaterThan(0);
  });

  it('Should show "CAJA DE AHORRO / DINERO EN CUENTA" as payment method label when paymentMethod.id is "account"', () => {
    const { getByText } = render(TransferSuccess, null, {
      ...routeParams,
      paymentMethod: { id: 'account' },
    });

    fireEvent.press(getByText('COMPARTIR COMPROBANTE'));

    expect(getByText('CAJA DE AHORRO / DINERO EN CUENTA')).toBeTruthy();
  });

  it('Should show "MI BILLETERA" as payment method label when no paymentMethod was given', () => {
    const { getByText } = render(TransferSuccess, null, { ...routeParams, paymentMethod: undefined });

    fireEvent.press(getByText('COMPARTIR COMPROBANTE'));

    expect(getByText('MI BILLETERA')).toBeTruthy();
  });

  it('Should close the receipt modal when pressing "CERRAR"', () => {
    const { getByText, queryByText } = render(TransferSuccess, null, routeParams);

    fireEvent.press(getByText('COMPARTIR COMPROBANTE'));
    expect(getByText('COMPROBANTE DE TRANSFERENCIA')).toBeTruthy();

    fireEvent.press(getByText('CERRAR'));

    expect(queryByText('COMPROBANTE DE TRANSFERENCIA')).toBeNull();
  });
});
