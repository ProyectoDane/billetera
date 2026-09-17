import React, { useEffect, useMemo, useState } from 'react';
import { View, TextInput, ScrollView, StatusBar } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import {
  getPaymentSettings,
  DEFAULT_PAYMENT_SETTINGS,
} from '../../../dataAccess/PaymentSimulationSettings';
import { formatNum } from '../../../utils/functions/formatNum';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { useUser } from '../../../context/MoneyContext';
import { colors, layout } from '../../../theme';

const randomAmount = () => {
  // Monto random entre $1.000 y $50.000, redondeado a la centena.
  const min = 1000;
  const max = 50000;
  const raw = Math.random() * (max - min) + min;
  return Math.round(raw / 100) * 100;
};

/**
 * Pasos 2 y 3 combinados del flujo de práctica "Pagar con QR": muestra el
 * comercio (según lo configurado en `PaymentSimulationSettings`, compartida
 * con el flujo de Transferencia) y el monto a pagar (fijo o a ingresar). La
 * elección del medio de pago se resuelve en la pantalla siguiente
 * (`QRPayPaymentSource`).
 *
 * route.params = { flowType: 'fixed' | 'manual' }
 */
const QRPayMerchant = ({ navigation, route }) => {
  const { flowType } = route?.params || {};
  const { currentUser } = useUser();
  const userId = currentUser?.id || 1;

  const [settings, setSettings] = useState(DEFAULT_PAYMENT_SETTINGS);
  const [fixedAmount] = useState(randomAmount);
  const [amountText, setAmountText] = useState('');
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    (async () => {
      const loaded = await getPaymentSettings(userId);
      setSettings(loaded);
    })();
  }, [userId]);

  const manualAmount = useMemo(() => {
    const parsed = Number(amountText.replace(/[^0-9]/g, ''));
    return Number.isFinite(parsed) ? parsed : 0;
  }, [amountText]);

  const amount = flowType === 'manual' ? manualAmount : fixedAmount;
  const isAmountValid = amount > 0;

  const handleContinue = () => {
    if (flowType === 'manual' && !isAmountValid) {
      setTouched(true);
      return;
    }
    navigation.navigate(SCREEN_NAME.QR_PAY_PAYMENT_SOURCE, {
      merchant: settings.merchantName,
      amount,
      settings,
    });
  };

  return (
    <SafeAreaView style={layout.fillMuted} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="PAGAR CON QR" showBackButton onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.merchantLabel}>LE VAS A PAGAR A:</Text>
          <Text style={styles.merchantName}>{settings.merchantName}</Text>

          <Text style={styles.amountLabel}>MONTO A PAGAR</Text>
          {flowType === 'manual' ? (
            <>
              <View style={styles.amountInputWrapper}>
                <Text style={styles.amountPrefix}>$</Text>
                <TextInput
                  style={styles.amountInput}
                  value={amountText}
                  onChangeText={setAmountText}
                  onBlur={() => setTouched(true)}
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor={colors.placeholder}
                />
              </View>
              {touched && !isAmountValid && (
                <Text style={styles.errorText}>INGRESÁ UN MONTO VÁLIDO</Text>
              )}
            </>
          ) : (
            <Text style={styles.amountFixed}>{formatNum(fixedAmount)}</Text>
          )}
        </View>

        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text="CONTINUAR"
            onPress={handleContinue}
            disabled={flowType === 'manual' && touched && !isAmountValid}
            fullWidth={true}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default QRPayMerchant;
