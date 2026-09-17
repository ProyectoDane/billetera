import React from 'react';
import { View, StatusBar } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import Stepper from './Stepper';
import QRStep1SVG from '../../../../assets/v2-raw/qr-step1.svg';
import QRStep2SVG from '../../../../assets/v2-raw/qr-step2.svg';
import QRStep3SVG from '../../../../assets/v2-raw/qr-step3.svg';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, spacing } from '../../../theme';

/**
 * QR Payment Step Components
 */
const QRStep1 = () => (
  <View style={styles.step}>
    <Text style={styles.instructionText}>
      TOCÁ BOTÓN QR.{'\n'}APUNTÁ TU CELULAR AL QR.
    </Text>
    <View style={[styles.illustrationContainer, styles.illustrationFirst]}>
      <QRStep1SVG  />
    </View>
  </View>
);

const QRStep2 = () => (
  <View style={styles.step}>
    <Text style={styles.instructionText}>
      REVISÁ O ESCRIBÍ EL PRECIO.
    </Text>
    <View style={[styles.illustrationContainer, { marginTop: spacing.xl }]}>
      <QRStep2SVG width={328} height={326} />
    </View>
  </View>
);

const QRStep3 = () => (
  <View style={styles.step}>
    <Text style={styles.instructionText}>
      ELEGÍ CÓMO PAGAR.{'\n'}APRETÁ EL BOTÓN CONFIRMAR.
    </Text>
    <View style={[styles.illustrationContainer, { marginTop: spacing.lg }]  }>
      <QRStep3SVG width={326} height={306} />
    </View>
  </View>
);

/**
 * QR Payment Flow component
 */
const QRPaymentFlow = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.screenContainer} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="PAGAR CON QR" showBackButton onBackPress={() => navigation.goBack()} />
      <Stepper
        steps={[
          { label: 'Paso 1', component: QRStep1 },
          { label: 'Paso 2', component: QRStep2 },
          { label: 'Paso 3', component: QRStep3 },
        ]}
        onComplete={() => navigation.navigate(SCREEN_NAME.DIGITAL_PAYMENT)}
        onCancel={() => navigation.goBack()}
      />
    </SafeAreaView>
  );
};

export default QRPaymentFlow;
