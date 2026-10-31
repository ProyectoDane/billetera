import React from 'react';
import { Modal, View, Image, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Text from '../Text';
import ActionButton from '../ActionButton';
import { formatNum } from '../../utils/functions/formatNum';
import styles from './styles';

const ComoPagoLogo = require('../../../assets/v2-raw/ComoPago/ComoPago.png');

/**
 * Modal que simula el "comprobante" de una transferencia de práctica. NO
 * genera un archivo real ni usa el share nativo del sistema: solo muestra un
 * comprobante estilizado con una marca de agua aclarando que es un ejemplo
 * didáctico, y un botón para cerrarlo.
 *
 * Props:
 * - visible: controla la visibilidad del modal
 * - onClose: callback al presionar "Cerrar"
 * - receipt: { recipientName, recipientCBU, recipientCUIT, amount,
 *              paymentMethodLabel, date }
 */
const TransferReceiptModal = ({ visible, onClose, receipt }) => {
  const {
    recipientName,
    recipientCBU,
    recipientCUIT,
    amount,
    paymentMethodLabel,
    date,
  } = receipt || {};

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <SafeAreaProvider>
        <SafeAreaView style={styles.backdrop} testID="receipt-modal-safe-area">
          <View style={styles.receiptCard}>
            <ScrollView style={styles.scroll} contentContainerStyle={styles.receiptContent}>
              <Image source={ComoPagoLogo} style={styles.logo} />
              <Text style={styles.title}>COMPROBANTE DE TRANSFERENCIA</Text>

              <View style={styles.row}>
                <Text style={styles.rowLabel}>FECHA</Text>
                <Text style={styles.rowValue}>{date}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.rowLabel}>DESTINATARIO</Text>
                <Text style={styles.rowValue}>{recipientName}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.rowLabel}>CBU</Text>
                <Text style={styles.rowValue}>{recipientCBU}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.rowLabel}>CUIT</Text>
                <Text style={styles.rowValue}>{recipientCUIT}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.row}>
                <Text style={styles.rowLabel}>MONTO TRANSFERIDO</Text>
                <Text style={styles.rowValue}>{formatNum(amount || 0)}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.rowLabel}>MEDIO DE PAGO</Text>
                <Text style={styles.rowValue}>{paymentMethodLabel}</Text>
              </View>

              <View style={styles.watermarkWrapper}>
                <Text style={styles.watermarkText}>
              ESTE ES UN EJEMPLO CON FINES DIDÁCTICOS DE UN COMPROBANTE DE TRANSFERENCIA. NO
              TIENE VALIDEZ.
                </Text>
              </View>

              <View style={styles.closeButtonWrapper}>
                <ActionButton variant="tertiary" text="CERRAR" onPress={onClose} fullWidth={true} />
              </View>
            </ScrollView>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
};

export default TransferReceiptModal;
