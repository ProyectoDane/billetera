import React from 'react';
import { View, Text, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import { formatNum } from '../../../utils/functions/formatNum';
import styles from './styles';

const paymentMethodLabel = (paymentMethod) => {
  if (!paymentMethod) return 'MI BILLETERA';
  if (paymentMethod.id === 'account') return 'CAJA DE AHORRO / DINERO EN CUENTA';
  if (paymentMethod.brand) return `${paymentMethod.title} ${paymentMethod.brand}`;
  return paymentMethod.title;
};

/**
 * Paso 4 del flujo de transferencia: revisar todos los datos antes de
 * confirmar. Al confirmar navega (replace) a TransferProcessing para simular
 * el envío.
 *
 * route.params = { recipientCBU, recipientName, recipientCUIT,
 *                   originAccountNumber, amount, paymentMethod, installments,
 *                   totalAmount, installmentAmount, tea, cftea }
 */
const TransferConfirmation = ({ navigation, route }) => {
  const {
    recipientCBU,
    recipientName,
    recipientCUIT,
    amount,
    paymentMethod,
    installments,
    totalAmount,
    installmentAmount,
  } = route?.params || {};

  const handleConfirm = () => {
    navigation.replace('TransferProcessing', route.params);
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="CONFIRMAR TRANSFERENCIA" showBackButton={false} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.rowLabel}>LE VAS A TRANSFERIR A:</Text>
          <Text style={styles.rowValue}>{recipientName}</Text>

          <Text style={styles.rowLabel}>CBU</Text>
          <Text style={styles.rowValue}>{recipientCBU}</Text>

          <Text style={styles.rowLabel}>CUIT</Text>
          <Text style={styles.rowValue}>{recipientCUIT}</Text>

          <View style={styles.divider} />

          <Text style={styles.rowLabel}>MONTO</Text>
          <Text style={styles.amountValue}>{formatNum(amount || 0)}</Text>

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
            text="CONFIRMAR TRANSFERENCIA"
            onPress={handleConfirm}
            fullWidth={true}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TransferConfirmation;
