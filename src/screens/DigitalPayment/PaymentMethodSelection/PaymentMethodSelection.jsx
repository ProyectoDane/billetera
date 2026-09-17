import React from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import Text from '../../../components/Text';
import QRIcon from '../../../../assets/v2-raw/qr-code.svg';
import TransferIcon from '../../../../assets/v2-raw/transfer.svg';
import styles from './styles';
import TipMessage from '../../../components/TipMessage';
import { SCREEN_NAME } from '../../../constants';
import { colors } from '../../../theme';
import DigitalScreen from '../../../components/DigitalScreen';

const PaymentMethodSelection = ({ navigation, route }) => {
  const practiceMode = route?.params?.practiceMode === true;

  const handleQRPayment = () => {
    if (practiceMode) {
      navigation.navigate(SCREEN_NAME.QR_PAY_FLOW_SELECTION);
    } else {
      navigation.navigate(SCREEN_NAME.QR_PAYMENT_FLOW);
    }
  };

  const handleTransferPayment = () => {
    if (practiceMode) {
      navigation.navigate(SCREEN_NAME.TRANSFER_ALIAS_ENTRY);
    } else {
      navigation.navigate(SCREEN_NAME.TRANSFER_PAYMENT_FLOW);
    }
  };

  return (
    <DigitalScreen title="PAGO DIGITAL">

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>PODÉS PAGAR A TRAVÉS DE:</Text>
        <View style={styles.optionsContainer}>
          <Pressable
            testID="payment-method-qr-option"
            android_ripple={{
              color: colors.brandTint,
              borderless: false,
              foreground: true
            }}
            onPress={handleQRPayment}
            style={({ pressed }) => [
              styles.optionCard,
              pressed && styles.optionCardPressed
            ]}
          >
            <View style={styles.option}>
              <QRIcon width={58} height={58} />
              <Text style={styles.optionTitle}>CÓDIGO QR</Text>
            </View>
          </Pressable>

          <Pressable
            testID="payment-method-transfer-option"
            android_ripple={{
              color: colors.brandTint,
              borderless: false,
              foreground: true
            }}
            onPress={handleTransferPayment}
            style={({ pressed }) => [
              styles.optionCard,
              pressed && styles.optionCardPressed
            ]}
          >
            <View style={styles.option}>
              <TransferIcon width={60} height={60} />
              <Text style={styles.optionTitle}>TRANSFERENCIA</Text>
            </View>
          </Pressable>
        </View>
        <TipMessage
          title="¿NECESITAS AYUDA?"
          message="PARA PAGAR VAS A NECESITAR TENER DINERO INGRESADO EN TU CUENTA O TENER CARGADAS EN LA APLICACIÓN TUS TARJETAS DE CRÉDITO O DÉBITO."
          compact
        />
      </ScrollView>
    </DigitalScreen>
  );
};

export default PaymentMethodSelection;

