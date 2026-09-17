import React, { useState } from 'react';
import { View, StatusBar } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import CheckAnimation from '../../../components/CheckAnimation';
import TransferReceiptModal from '../../../components/TransferReceiptModal';
import { formatNum } from '../../../utils/functions/formatNum';
import { paymentMethodLabel } from '../PaymentSourceSelector';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, layout } from '../../../theme';

const formatToday = () => {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  return `${day}/${month}/${year}`;
};

/**
 * Paso 5 del flujo de transferencia: éxito. Ofrece "Compartir comprobante"
 * que abre un modal con un comprobante simulado (con marca de agua) y no un
 * compartir real del sistema.
 *
 * route.params = { recipientName, recipientCBU, recipientCUIT, amount,
 *                   paymentMethod, totalAmount }
 */
const TransferSuccess = ({ navigation, route }) => {
  const { recipientName, recipientCBU, recipientCUIT, amount, paymentMethod, totalAmount } =
    route?.params || {};
  const [showReceipt, setShowReceipt] = useState(false);

  const handleRetry = () => {
    navigation.navigate(SCREEN_NAME.TRANSFER_ALIAS_ENTRY);
  };

  const handleExit = () => {
    navigation.popToTop();
  };

  return (
    <SafeAreaView style={layout.fillSurface} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="TRANSFERIR DINERO" showBackButton={false} />
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          <CheckAnimation size={110} />
        </View>
        <Text testID="transfer-success-title" style={styles.title}>¡LO LOGRASTE!</Text>
        <Text style={styles.subtitle}>Le transferiste correctamente a {recipientName}.</Text>
        <Text style={styles.amount}>{formatNum(amount || 0)}</Text>

        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text="COMPARTIR COMPROBANTE"
            testID="transfer-success-share-receipt-button"
            onPress={() => setShowReceipt(true)}
            fullWidth={true}
          />
          <ActionButton
            variant="continue"
            text="HACER OTRA TRANSFERENCIA"
            testID="transfer-success-retry-button"
            onPress={handleRetry}
            fullWidth={true}
          />
          <ActionButton
            variant="tertiary"
            text="VOLVER AL INICIO"
            testID="transfer-success-exit-button"
            onPress={handleExit}
            fullWidth={true}
          />
        </View>
      </View>

      <TransferReceiptModal
        visible={showReceipt}
        onClose={() => setShowReceipt(false)}
        receipt={{
          recipientName,
          recipientCBU,
          recipientCUIT,
          amount: totalAmount || amount,
          paymentMethodLabel: paymentMethodLabel(paymentMethod),
          date: formatToday(),
        }}
      />
    </SafeAreaView>
  );
};

export default TransferSuccess;
