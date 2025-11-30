import React, { useState } from 'react';
import { View, Text, StatusBar, ScrollView } from 'react-native';
import Header from '../../../components/Header';
import HorizontalStepper from '../../../components/HorizontalStepper';
import ActionButton from '../../../components/ActionButton';
import ChevronLeft from '../../../../assets/v2-raw/back-arrow.svg';
import IllustrationSVG from '../../../../assets/v2-raw/qr-step3.svg';
import styles from './styles';

const QRPaymentStep3 = ({ navigation, route }) => {
  const { amount = '0' } = route?.params || {};
  const [selectedMethod, setSelectedMethod] = useState('biometric');

  const steps = [
    { label: 'Paso 1' },
    { label: 'Paso 2' },
    { label: 'Paso 3' },
  ];

  const handleFinish = () => {
    // Navigate to success screen or back to main menu
    navigation.navigate('DigitalPayment');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header 
        title="PAGAR CON QR" 
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
      />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <HorizontalStepper steps={steps} currentStep={3} />
        
        <View style={styles.content}>
          <View style={styles.instructionBox}>
            <Text style={styles.instructionTitle}>ELEGÍ CÓMO PAGAR</Text>
            <Text style={styles.instructionSubtitle}>APRETÁ EL BOTÓN CONFIRMAR.</Text>
          </View>

          <View style={styles.illustrationContainer}>
            <IllustrationSVG width={320} height={320} />
          </View>
        </View>
      </ScrollView>

      <View style={styles.buttonWrapper}>
        <ActionButton
          variant="secondary"
          text="VOLVER AL PASO ANTERIOR"
          onPress={handleBack}
          iconLeft={<ChevronLeft width={24} height={24} />}
          fullWidth={true}
        />
        <ActionButton
          variant="primary"
          text="FINALIZAR"
          onPress={handleFinish}
          fullWidth={true}
        />
      </View>
    </View>
  );
};

export default QRPaymentStep3;

