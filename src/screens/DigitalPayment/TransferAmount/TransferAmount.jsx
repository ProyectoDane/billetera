import React, { useMemo, useState } from 'react';
import { View, TextInput, ScrollView, StatusBar } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import TipMessage from '../../../components/TipMessage';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, typography } from '../../../theme';

/**
 * Paso 3 del flujo de transferencia: el usuario ingresa el importe a
 * transferir. La selección del origen de los fondos (cuenta/tarjeta/préstamo)
 * y las cuotas se resuelven en la pantalla siguiente (TransferPaymentSource).
 *
 * route.params = { recipientCBU, recipientName, recipientCUIT,
 *                   originAccountNumber, settings }
 */
const TransferAmount = ({ navigation, route }) => {
  const { recipientCBU, recipientName, recipientCUIT, originAccountNumber, settings } =
    route?.params || {};

  const [amountText, setAmountText] = useState('');
  const [touched, setTouched] = useState(false);

  const amount = useMemo(() => {
    const parsed = Number(amountText.replace(/[^0-9]/g, ''));
    return Number.isFinite(parsed) ? parsed : 0;
  }, [amountText]);

  const isAmountValid = amount > 0;

  const handleContinue = () => {
    if (!isAmountValid) {
      setTouched(true);
      return;
    }
    navigation.navigate(SCREEN_NAME.TRANSFER_PAYMENT_SOURCE, {
      recipientCBU,
      recipientName,
      recipientCUIT,
      originAccountNumber,
      settings,
      amount,
    });
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="TRANSFERIR DINERO" showBackButton onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.label}>MONTO A TRANSFERIR</Text>
          <View style={styles.amountInputWrapper}>
            <Text style={styles.amountPrefix}>$</Text>
            <TextInput
              testID="transfer-amount-input"
              style={styles.amountInput}
              value={amountText}
              onChangeText={setAmountText}
              onBlur={() => setTouched(true)}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor={colors.placeholder}
              autoFocus
            />
          </View>
          {touched && !isAmountValid && (
            <Text style={styles.errorText}>INGRESÁ UN MONTO VÁLIDO</Text>
          )}
        </View>

        <TipMessage
          title="¿NECESITAS AYUDA?"
          message="EN EL SIGUIENTE PASO ELEGÍS DESDE DÓNDE SALEN LOS FONDOS."
          containerStyle={{ marginBottom: 25 }}
          textStyle={{ fontSize: typography.size.sm, lineHeight: 18 }}
        />

        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text="SIGUIENTE"
            testID="transfer-amount-next-button"
            onPress={handleContinue}
            disabled={touched && !isAmountValid}
            fullWidth={true}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TransferAmount;
