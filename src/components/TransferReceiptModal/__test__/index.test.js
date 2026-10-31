import { fireEvent, render } from 'test-utils';
import { StyleSheet } from 'react-native';
import { SafeAreaInsetsContext, setMockModalInsets } from 'react-native-safe-area-context';
import { spacing } from '../../../theme';

import TransferReceiptModal from '..';

jest.mock('react-native-safe-area-context', () =>
  require('../../../utils/mockModalSafeArea').default(),
);

const receipt = {
  recipientName: 'Juan Pérez',
  recipientCBU: '1234567890123456789012',
  recipientCUIT: '20-12345678-9',
  amount: 1500,
  paymentMethodLabel: 'Tarjeta de débito',
  date: '01/01/2024',
};

describe('Should render TransferReceiptModal', () => {
  afterEach(() => setMockModalInsets({}));

  it.each([0, 48])('keeps the receipt inside the modal safe area with a %ipt navigation bar', (bottom) => {
    setMockModalInsets({ top: 24, bottom, left: 12, right: 8 });
    const Modal = (props) => (
      <SafeAreaInsetsContext.Provider value={{ top: 0, bottom: 96, left: 0, right: 0 }}>
        <TransferReceiptModal {...props} />
      </SafeAreaInsetsContext.Provider>
    );
    const { getByTestId } = render(Modal, undefined, undefined, { visible: true, receipt });
    const backdrop = StyleSheet.flatten(getByTestId('receipt-modal-safe-area').props.style);

    expect(backdrop.paddingBottom).toBe(spacing.xxl + bottom);
    expect(backdrop.paddingTop).toBe(spacing.xxl + 24);
    expect(backdrop.paddingLeft).toBe(spacing.xxl + 12);
    expect(backdrop.paddingRight).toBe(spacing.xxl + 8);
  });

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
