import React, { useEffect } from 'react';
import { View, Text, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Spinner from '../../../components/Spinner';
import styles from './styles';

/**
 * Simula el tiempo de "procesamiento" (~4 segundos) entre la confirmación de
 * la transferencia y la pantalla de éxito.
 *
 * route.params se reenvían tal cual a TransferSuccess.
 */
const TransferProcessing = ({ navigation, route }) => {
  useEffect(() => {
    const delay = 4000 + Math.random() * 500; // ~4000-4500ms
    const timeout = setTimeout(() => {
      navigation.replace('TransferSuccess', route.params);
    }, delay);
    return () => clearTimeout(timeout);
  }, [navigation, route]);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <View style={styles.container}>
        <View style={styles.spinnerWrapper}>
          <Spinner size="large" color="#1f4183" />
        </View>
        <Text style={styles.title}>PROCESANDO TRANSFERENCIA...</Text>
        <Text style={styles.subtitle}>Esperá un momento, no cierres la aplicación.</Text>
      </View>
    </SafeAreaView>
  );
};

export default TransferProcessing;
