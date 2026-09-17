import React from 'react';
import { View, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as LocalAuthentication from 'expo-local-authentication';
import PasswordIcon from '../../../../assets/v2-raw/fi-rs-password.svg';
import PatternIcon from '../../../../assets/v2-raw/pattern-icon.svg';
import FingerprintIcon from '../../../../assets/v2-raw/huella-digital.svg';
import FaceIcon from '../../../../assets/v2-raw/fi-rs-smile.svg';
import Header from '../../../components/Header';
import TipMessage from '../../../components/TipMessage';
import { alertNotification } from '../../../utils/functions/alertNotification';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, layout } from '../../../theme';

// Métodos aún no implementados en el flujo de práctica.
const COMING_SOON_METHODS = [];

const MethodSelection = ({ navigation, route }) => {
  const practiceMode = route?.params?.practiceMode === true;

  const handleFingerprintPractice = async () => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      if (!hasHardware || !isEnrolled) {
        alertNotification(
          'Necesitas un dispositivo con lector de huella digital para poder acceder',
          'warning'
        );
        return;
      }
      navigation.navigate(SCREEN_NAME.FINGERPRINT_LOGIN);
    } catch (_err) {
      alertNotification(
        'Necesitas un dispositivo con lector de huella digital para poder acceder',
        'warning'
      );
    }
  };

  const handleFaceIdPractice = async () => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
      const hasFacialRecognition = supportedTypes.includes(
        LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION
      );
      if (!hasHardware || !isEnrolled || !hasFacialRecognition) {
        alertNotification(
          'Necesitas un dispositivo con reconocimiento facial para poder acceder',
          'warning'
        );
        return;
      }
      navigation.navigate(SCREEN_NAME.FACE_ID_LOGIN);
    } catch (_err) {
      alertNotification(
        'Necesitas un dispositivo con reconocimiento facial para poder acceder',
        'warning'
      );
    }
  };

  const handleMethodSelect = (method) => {
    if (practiceMode) {
      if (COMING_SOON_METHODS.includes(method)) {
        alertNotification('Este método estará disponible próximamente.', 'info');
        return;
      }
      if (method === 'fingerprint') {
        handleFingerprintPractice();
        return;
      }
      if (method === 'face') {
        handleFaceIdPractice();
        return;
      }
      const nextScreen = method === 'pattern' ? SCREEN_NAME.PATTERN_ENTRY : SCREEN_NAME.PIN_ENTRY;
      navigation.navigate(nextScreen, { mode: 'define' });
      return;
    }
    navigation.navigate(SCREEN_NAME.METHOD_INFO, { selectedMethod: method });
  };

  const methods = [
    { id: 'pin', icon: PasswordIcon, title: 'PIN', iconSize: { width: 57, height: 57 } },
    { id: 'pattern', icon: PatternIcon, title: 'PATRÓN', iconSize: { width: 57, height: 57 } },
    { id: 'fingerprint', icon: FingerprintIcon, title: 'HUELLA', iconSize: { width: 57, height: 57 } },
    { id: 'face', icon: FaceIcon, title: 'ROSTRO', iconSize: { width: 57, height: 57 } },
  ];

  return (
    <SafeAreaView style={layout.fill} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header
        title="INGRESAR A LA APP"
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Título */}
        <Text style={styles.title}>
          SELECCIONÁ EL MÉTODO CON EL QUE DESEAS INGRESAR:
        </Text>

        {/* Grid de métodos */}
        <View style={styles.methodsGrid}>
          {methods.map((method) => {
            const isComingSoon = practiceMode && COMING_SOON_METHODS.includes(method.id);
            return (
              <TouchableOpacity
                key={method.id}
                style={[styles.methodCard, isComingSoon && styles.methodCardDisabled]}
                onPress={() => handleMethodSelect(method.id)}
                activeOpacity={0.7}
              >
                <View style={styles.methodContent}>
                  <View style={styles.iconContainer}>
                    <method.icon {...method.iconSize} />
                  </View>
                  <Text
                    style={styles.methodTitle}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.8}
                  >
                    {method.title}
                  </Text>
                  {isComingSoon && (
                    <Text style={styles.comingSoonBadge}>PRÓXIMAMENTE</Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <TipMessage
          title="¿NECESITAS AYUDA?"
          message="RECUERDA EL MÉTODO DE INGRESO QUE ELEGISTE AL DAR DE ALTA EL USUARIO."
          containerStyle={{ paddingHorizontal: 22, marginTop: 25, marginBottom: 30 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default MethodSelection;
