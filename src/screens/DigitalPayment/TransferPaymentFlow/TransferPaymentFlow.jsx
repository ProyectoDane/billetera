import React from 'react';
import { View, StatusBar } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import Stepper from '../QRPaymentFlow/Stepper';
import TransferStep1SVG from '../../../../assets/v2-raw/transfer-step1.svg';
import TransferStep2SVG from '../../../../assets/v2-raw/transfer-step2.svg';
import TransferStep3SVG from '../../../../assets/v2-raw/transfer-step3.svg';
import TransferStep4SVG from '../../../../assets/v2-raw/transfer-step4.svg';
import styles from '../QRPaymentFlow/styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, spacing } from '../../../theme';

/**
 * Transfer Payment Step Components
 */
const TransferStep1 = () => (
  <View style={styles.step}>
    <Text style={styles.instructionText}>
      INGRESÁ EL ALIAS O ELEGI UNO DE TUS CONTACTOS.
    </Text>
    <View style={[styles.illustrationContainer, { marginTop: spacing.xl }]}>
      <TransferStep1SVG />
    </View>
  </View>
);

const TransferStep2 = () => (
  <View style={styles.step}>
    <Text style={styles.instructionText}>REVISAR QUE LOS DATOS SEAN{'\n'}CORRECTOS.</Text>
    <View style={[styles.illustrationContainer, { marginTop: spacing.xl }]}>
      <TransferStep2SVG />
    </View>
  </View>
);

const TransferStep3 = () => (
  <View style={styles.step}>
    <Text style={styles.instructionText}>ESCRIBI EL PRECIO QUE VAS A{'\n'}TRANSFERIR.</Text>
    <View style={[styles.illustrationContainer, { marginTop: spacing.xl }]}>
      <TransferStep3SVG />
    </View>
  </View>
);

const TransferStep4 = () => (
  <View style={styles.step}>
    <Text style={styles.instructionText}>APRETÁ EL BOTÓN CONFIRMAR.</Text>
    <View style={[styles.illustrationContainer, { marginTop: spacing.xl }]}>
      <TransferStep4SVG />
    </View>
  </View>
);

/**
 * Transfer Payment Flow component
 */
const TransferPaymentFlow = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.screenContainer} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="TRANSFERIR DINERO" showBackButton={true} onBackPress={() => navigation.goBack()} />
      <Stepper
        steps={[
          { label: 'Paso 1', component: TransferStep1 },
          { label: 'Paso 2', component: TransferStep2 },
          { label: 'Paso 3', component: TransferStep3 },
          { label: 'Paso 4', component: TransferStep4 },
        ]}
        onComplete={() => navigation.navigate(SCREEN_NAME.DIGITAL_PAYMENT)}
        onCancel={() => navigation.goBack()}
      />
    </SafeAreaView>
  );
};

export default TransferPaymentFlow;
