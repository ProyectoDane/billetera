import React from 'react';
import { View, Text, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import { formatNum } from '../../../utils/functions/formatNum';
import styles from './styles';

/**
 * Paso 4 del flujo de práctica "Pagar con QR": revisar los datos del pago
 * antes de confirmarlo. No hay descuento real de dinero.
 *
 * route.params = { merchant, amount }
 */
const QRPayConfirmation = ({ navigation, route }) => {
  const { merchant, amount } = route?.params || {};

  const handleConfirm = () => {
    navigation.replace('QRPayProcessing', { merchant, amount });
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="CONFIRMAR PAGO" showBackButton={false} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.rowLabel}>LE VAS A PAGAR A:</Text>
          <Text style={styles.rowValue}>{merchant}</Text>

          <Text style={styles.rowLabel}>MONTO</Text>
          <Text style={styles.amountValue}>{formatNum(amount || 0)}</Text>

          <View style={styles.divider} />

          <Text style={styles.rowLabel}>CUENTA ORIGEN</Text>
          <Text style={styles.rowValue}>MI BILLETERA</Text>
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
