import React from 'react';
import { View, ScrollView, StatusBar } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import { formatNum } from '../../../utils/functions/formatNum';
import { paymentMethodLabel } from '../PaymentSourceSelector';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, layout } from '../../../theme';

/**
 * Paso 4 del flujo de práctica "Pagar con QR": revisar los datos del pago,
 * incluido el medio de pago elegido en `QRPayPaymentSource`, antes de
 * confirmarlo. No hay descuento real de dinero.
 *
 * route.params = { merchant, amount, paymentMethod, installments,
 *                   totalAmount, installmentAmount, tea, cftea }
 */
const QRPayConfirmation = ({ navigation, route }) => {
  const { merchant, amount, paymentMethod, installments, totalAmount, installmentAmount } =
    route?.params || {};

  const handleConfirm = () => {
    navigation.replace(SCREEN_NAME.QR_PAY_PROCESSING, route.params);
  };

  return (
    <SafeAreaView style={layout.fillMuted} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="CONFIRMAR PAGO" showBackButton={false} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.rowLabel}>LE VAS A PAGAR A:</Text>
          <Text style={styles.rowValue}>{merchant}</Text>

          <Text style={styles.rowLabel}>MONTO</Text>
          <Text style={styles.amountValue}>{formatNum(amount || 0)}</Text>

          <View style={styles.divider} />

          <Text style={styles.rowLabel}>MEDIO DE PAGO</Text>
          <Text style={styles.rowValue}>{paymentMethodLabel(paymentMethod)}</Text>

          {installments > 1 && (
            <>
              <Text style={styles.rowLabel}>CUOTAS</Text>
              <Text style={styles.rowValue}>
                {installments} pagos de {formatNum(installmentAmount)}
              </Text>

              <Text style={styles.rowLabel}>TOTAL A PAGAR</Text>
              <Text style={styles.rowValue}>{formatNum(totalAmount)}</Text>
            </>
          )}
        </View>

        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text="CONFIRMAR PAGO"
            onPress={handleConfirm}
            fullWidth={true}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default QRPayConfirmation;
