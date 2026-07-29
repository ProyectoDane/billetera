import React, { useEffect } from 'react';
import { View, Text, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Spinner from '../../../components/Spinner';
import styles from './styles';

/**
 * Simula el tiempo de "procesamiento" (3 a 4 segundos) entre elegir el monto
 * y la cuenta origen, y la pantalla de confirmación del pago.
 *
 * route.params = { merchant, amount }
 */
const QRPayProcessing = ({ navigation, route }) => {
  const { merchant, amount } = route?.params || {};

  useEffect(() => {
    const delay = 3000 + Math.random() * 1000; // 3000-4000ms
    const timeout = setTimeout(() => {
      navigation.replace('QRPaySuccess', { merchant, amount });
    }, delay);
    return () => clearTimeout(timeout);
  }, [navigation, merchant, amount]);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <View style={styles.container}>
        <View style={styles.spinnerWrapper}>
          <Spinner size="large" color="#1f4183" />
        </View>
        <Text style={styles.title}>PROCESANDO PAGO...</Text>
        <Text style={styles.subtitle}>Esperá un momento, no cierres la aplicación.</Text>
      </View>
    </SafeAreaView>
  );
};

export default QRPayProcessing;
