import React from 'react';
import { View, StatusBar } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import CheckAnimation from '../../../components/CheckAnimation';
import { formatNum } from '../../../utils/functions/formatNum';
import { paymentMethodLabel } from '../PaymentSourceSelector';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, layout } from '../../../theme';

/**
 * Paso 5 del flujo de práctica "Pagar con QR": éxito.
 *
 * route.params = { merchant, amount, paymentMethod, installments,
 *                   totalAmount, installmentAmount, tea, cftea }
 */
const QRPaySuccess = ({ navigation, route }) => {
  const { merchant, amount, paymentMethod, installments, totalAmount } = route?.params || {};

  const handleRetry = () => {
    navigation.navigate(SCREEN_NAME.QR_PAY_FLOW_SELECTION);
  };

  const handleExit = () => {
    navigation.popToTop();
  };

  return (
    <SafeAreaView style={layout.fillSurface} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="PAGAR CON QR" showBackButton={false} />
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          <CheckAnimation size={110} />
        </View>
        <Text style={styles.title}>¡LO LOGRASTE!</Text>
        <Text style={styles.subtitle}>Le pagaste correctamente a {merchant}.</Text>
        <Text style={styles.amount}>{formatNum((installments > 1 ? totalAmount : amount) || 0)}</Text>
        <Text style={styles.paymentMethod}>{paymentMethodLabel(paymentMethod)}</Text>
        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text="HACER OTRO PAGO"
            onPress={handleRetry}
            fullWidth={true}
          />
          <ActionButton
            variant="tertiary"
            text="VOLVER AL INICIO"
            onPress={handleExit}
            fullWidth={true}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default QRPaySuccess;
