import React from 'react';
import { View, Text, StatusBar, ScrollView } from 'react-native';
import Header from '../../../components/Header';
import HorizontalStepper from '../../../components/HorizontalStepper';
import ActionButton from '../../../components/ActionButton';
import ChevronRight from '../../../../assets/v2-raw/chevron-right.svg';
import IllustrationSVG from '../../../../assets/v2-raw/qr-step1.svg';
import styles from './styles';

const QRPaymentStep1 = ({ navigation, route }) => {
  const steps = [
    { label: 'Paso 1' },
    { label: 'Paso 2' },
    { label: 'Paso 3' },
  ];

  const handleContinue = () => {
    navigation.navigate('QRPaymentStep2');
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
        <HorizontalStepper steps={steps} currentStep={1} />
        
        <View style={styles.content}>
          <View style={styles.instructionBox}>
            <Text style={styles.instructionTitle}>TOCÁ BOTÓN QR.</Text>
            <Text style={styles.instructionTitle}>APUNTÁ TU CELULAR AL QR.</Text>
          </View>

          <View style={styles.illustrationContainer}>
            <IllustrationSVG width={320} height={320} />
          </View>

          <View style={styles.helpBox}>
            <View style={styles.helpIcon}>
              <Text style={styles.lightbulb}>💡</Text>
            </View>
            <Text style={styles.helpText}>
              PARA PAGAR VAS A NECESITAR TENER DINERO INGRESADO EN TU CUENTA O TENER CARGADAS EN LA APLICACIÓN TUS TARJETAS DE CRÉDITO O DÉBITO.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.buttonWrapper}>
        <ActionButton
          variant="primary"
          text="CONTINUAR"
          onPress={handleContinue}
          iconRight={<ChevronRight width={24} height={24} />}
          fullWidth={true}
        />
      </View>
    </View>
  );
};

export default QRPaymentStep1;

