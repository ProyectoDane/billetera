import React from 'react';
import { View, Text, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import CheckAnimation from '../../../components/CheckAnimation';
import { formatNum } from '../../../utils/functions/formatNum';
import styles from './styles';

/**
 * Paso 5 del flujo de práctica "Pagar con QR": éxito.
 *
 * route.params = { merchant, amount }
 */
const QRPaySuccess = ({ navigation, route }) => {
  const { merchant, amount } = route?.params || {};

  const handleRetry = () => {
    navigation.navigate('QRPayFlowSelection');
  };

  const handleExit = () => {
    navigation.popToTop();
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="PAGAR CON QR" showBackButton={false} />
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          <CheckAnimation size={110} />
        </View>
        <Text style={styles.title}>¡LO LOGRASTE!</Text>
        <Text style={styles.subtitle}>Le pagaste correctamente a {merchant}.</Text>
        <Text style={styles.amount}>{formatNum(amount || 0)}</Text>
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
