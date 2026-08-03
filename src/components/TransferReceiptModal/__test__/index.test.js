import { fireEvent, render } from 'test-utils';

import TransferReceiptModal from '..';

const receipt = {
  recipientName: 'Juan Pérez',
  recipientCBU: '1234567890123456789012',
  recipientCUIT: '20-12345678-9',
  amount: 1500,
  paymentMethodLabel: 'Tarjeta de débito',
  date: '01/01/2024',
};

describe('Should render TransferReceiptModal', () => {
  it('Should render nothing visible when visible is false', () => {
    const { queryByText } = render(TransferReceiptModal, undefined, undefined, {
      visible: false,
      receipt,
    });

    expect(queryByText('COMPROBANTE DE TRANSFERENCIA')).toBeNull();
  });

  it('Should render receipt data when visible', () => {
    const { getByText } = render(TransferReceiptModal, undefined, undefined, {
      visible: true,
      receipt,
    });

    expect(getByText('COMPROBANTE DE TRANSFERENCIA')).toBeTruthy();
    expect(getByText('Juan Pérez')).toBeTruthy();
    expect(getByText(receipt.recipientCBU)).toBeTruthy();
    expect(getByText(receipt.recipientCUIT)).toBeTruthy();
    expect(getByText('Tarjeta de débito')).toBeTruthy();
    expect(getByText('01/01/2024')).toBeTruthy();
  });

  it('Should render a formatted amount', () => {
    const { getByText } = render(TransferReceiptModal, undefined, undefined, {
      visible: true,
      receipt,
    });

    expect(getByText('$1.500,00')).toBeTruthy();
  });

  it('Should render 0 amount when receipt is not provided', () => {
    const { getByText } = render(TransferReceiptModal, undefined, undefined, {
      visible: true,
    });

    expect(getByText('$0,00')).toBeTruthy();
  });

  it('Should call onClose when the close button is pressed', () => {
    const onClose = jest.fn();
    const { getByText } = render(TransferReceiptModal, undefined, undefined, {
      visible: true,
      receipt,
      onClose,
    });

    fireEvent.press(getByText('CERRAR'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
