import React, { useEffect } from 'react';
import { View, StatusBar } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Spinner from '../../../components/Spinner';
import { deductAccountBalance } from '../../../dataAccess/PaymentSimulationSettings';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { useUser } from '../../../context/MoneyContext';
import { colors, layout } from '../../../theme';

/**
 * Simula el tiempo de "procesamiento" (3 a 4 segundos) entre confirmar el
 * pago y la pantalla de éxito. Si el medio de pago elegido fue "Caja de
 * ahorro / Dinero en cuenta", descuenta el monto pagado del "Saldo en
 * cuenta" configurado en `PaymentSimulationSettings` antes de navegar a la
 * pantalla de éxito (el flujo siempre resuelve en éxito).
 *
 * route.params ({ merchant, amount, paymentMethod, installments,
 * totalAmount, installmentAmount, tea, cftea }) se reenvían tal cual a
 * QRPaySuccess.
 */
const QRPayProcessing = ({ navigation, route }) => {
  const { currentUser } = useUser();
  const userId = currentUser?.id || 1;

  useEffect(() => {
    const delay = 3000 + Math.random() * 1000; // 3000-4000ms
    const timeout = setTimeout(async () => {
      const { paymentMethod, totalAmount, amount } = route.params || {};
      if (paymentMethod?.id === 'account') {
        await deductAccountBalance(userId, totalAmount || amount);
      }
      navigation.replace(SCREEN_NAME.QR_PAY_SUCCESS, route.params);
    }, delay);
    return () => clearTimeout(timeout);
  }, [navigation, route, userId]);

  return (
    <SafeAreaView style={layout.fillSurface} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <View style={styles.container}>
        <View style={styles.spinnerWrapper}>
          <Spinner size="large" color={colors.brand} />
        </View>
        <Text style={styles.title}>PROCESANDO PAGO...</Text>
        <Text style={styles.subtitle}>Esperá un momento, no cierres la aplicación.</Text>
      </View>
    </SafeAreaView>
  );
};

export default QRPayProcessing;
