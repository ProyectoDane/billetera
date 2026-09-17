import React from 'react';
import { View, StatusBar } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import CheckAnimation from '../../../components/CheckAnimation';
import LockIcon from '../../../../assets/v2-raw/fi-rs-lock.svg';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, layout } from '../../../theme';

const METHOD_LABEL = {
  pin: 'PIN',
  pattern: 'PATRÓN',
  fingerprint: 'HUELLA',
  face: 'ROSTRO',
};

// Métodos biométricos: no tienen un paso de "definir" dentro de la app (usan
// la huella/rostro real ya enrolado en el dispositivo), así que no tiene
// sentido ofrecer "cambiarlo".
const BIOMETRIC_METHODS = ['fingerprint', 'face'];

const ENTRY_SCREEN_BY_METHOD = {
  pattern: SCREEN_NAME.PATTERN_ENTRY,
  fingerprint: SCREEN_NAME.FINGERPRINT_LOGIN,
  face: SCREEN_NAME.FACE_ID_LOGIN,
};

/**
 * Pantalla de resultado compartida entre PIN, Patrón, Huella y Face ID para
 * el flujo "Quiero practicar" (Ingresar a la app).
 *
 * route.params = { method: 'pin' | 'pattern' | 'fingerprint' | 'face', outcome: 'success' | 'locked' }
 */
const PracticeResult = ({ navigation, route }) => {
  const { method = 'pin', outcome = 'success' } = route?.params || {};
  const entryScreen = ENTRY_SCREEN_BY_METHOD[method] || SCREEN_NAME.PIN_ENTRY;
  const methodLabel = METHOD_LABEL[method] || METHOD_LABEL.pin;
  const isSuccess = outcome === 'success';
  const isBiometric = BIOMETRIC_METHODS.includes(method);
  const canChangeMethod = !isBiometric;

  const handleRetry = () => {
    navigation.replace(entryScreen, isBiometric ? undefined : { mode: 'verify' });
  };

  const handleChange = () => {
    navigation.replace(entryScreen, { mode: 'define' });
  };

  const handleExit = () => {
    navigation.popToTop();
  };

  return (
    <SafeAreaView style={layout.fillSurface} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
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
