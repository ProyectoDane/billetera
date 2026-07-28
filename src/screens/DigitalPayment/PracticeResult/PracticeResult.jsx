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
};

/**
 * Pantalla de resultado compartida entre PIN y Patrón para el flujo
 * "Quiero practicar" (Ingresar a la app).
 *
 * route.params = { method: 'pin' | 'pattern', outcome: 'success' | 'locked' }
 */
const PracticeResult = ({ navigation, route }) => {
  const { method = 'pin', outcome = 'success' } = route?.params || {};
  const entryScreen = method === 'pattern' ? 'PatternEntry' : 'PinEntry';
  const methodLabel = METHOD_LABEL[method] || METHOD_LABEL.pin;
  const isSuccess = outcome === 'success';

  const handleRetry = () => {
    navigation.replace(entryScreen, { mode: 'verify' });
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
          <ActionButton
            variant="outline"
            text={`CAMBIAR EL ${methodLabel}`}
            onPress={handleChange}
            fullWidth={true}
          />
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
