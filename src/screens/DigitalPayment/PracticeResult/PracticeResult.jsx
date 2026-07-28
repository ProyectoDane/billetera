import React from 'react';
import { View, Text, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import CheckAnimation from '../../../components/CheckAnimation';
import LockIcon from '../../../../assets/v2-raw/fi-rs-lock.svg';
import styles from './styles';

const METHOD_LABEL = {
  pin: 'PIN',
  pattern: 'PATRÓN',
  fingerprint: 'HUELLA',
};

/**
 * Pantalla de resultado compartida entre PIN, Patrón y Huella para el flujo
 * "Quiero practicar" (Ingresar a la app).
 *
 * route.params = { method: 'pin' | 'pattern' | 'fingerprint', outcome: 'success' | 'locked' }
 */
const PracticeResult = ({ navigation, route }) => {
  const { method = 'pin', outcome = 'success' } = route?.params || {};
  const entryScreen =
    method === 'pattern' ? 'PatternEntry' : method === 'fingerprint' ? 'FingerprintLogin' : 'PinEntry';
  const methodLabel = METHOD_LABEL[method] || METHOD_LABEL.pin;
  const isSuccess = outcome === 'success';
  // La huella no tiene un paso de "definir" dentro de la app (es la huella
  // real del dispositivo), así que no tiene sentido ofrecer "cambiarla".
  const canChangeMethod = method !== 'fingerprint';

  const handleRetry = () => {
    navigation.replace(entryScreen, method === 'fingerprint' ? undefined : { mode: 'verify' });
  };

  const handleChange = () => {
    navigation.replace(entryScreen, { mode: 'define' });
  };

  const handleExit = () => {
    navigation.popToTop();
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="INGRESAR A LA APP" showBackButton={false} />
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          {isSuccess ? (
            <CheckAnimation size={110} />
          ) : (
            <View style={styles.lockedIconWrapper}>
              <LockIcon width={48} height={48} />
            </View>
          )}
        </View>
        <Text style={styles.title}>
          {isSuccess ? '¡LO LOGRASTE!' : `${methodLabel} INCORRECTO`}
        </Text>
        <Text style={styles.subtitle}>
          {isSuccess
            ? `Ingresaste correctamente con tu ${methodLabel.toLowerCase()}.`
            : `Alcanzaste el máximo de intentos. ¿Qué querés hacer?`}
        </Text>
        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text="INTENTAR OTRA VEZ"
            onPress={handleRetry}
            fullWidth={true}
          />
          {canChangeMethod && (
            <ActionButton
              variant="outline"
              text={`CAMBIAR EL ${methodLabel}`}
              onPress={handleChange}
              fullWidth={true}
            />
          )}
          <ActionButton
            variant="tertiary"
            text="SALIR"
            onPress={handleExit}
            fullWidth={true}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default PracticeResult;
