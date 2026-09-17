import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import PaymentSourceSelector from '../PaymentSourceSelector';
import { DEFAULT_PAYMENT_SETTINGS } from '../../../dataAccess/PaymentSimulationSettings';
import { SCREEN_NAME } from '../../../constants';
import { colors, layout } from '../../../theme';

/**
 * Paso 3.5 del flujo de transferencia: el usuario elige, mediante el
 * selector de medio de pago compartido (`PaymentSourceSelector`), desde qué
 * cuenta salen los fondos (Caja de Ahorro, Préstamo, VISA o Mastercard,
 * estos últimos dos según lo habilitado en `PaymentSimulationSettings`) y,
 * si corresponde, la cantidad de cuotas. El saldo mostrado y validado para
 * "Caja de ahorro" es el "Saldo en cuenta" configurado en
 * `PaymentSimulationSettings` (independiente del dinero físico de "Mi
 * Billetera").
 *
 * route.params = { recipientCBU, recipientName, recipientCUIT,
 *                   originAccountNumber, settings, amount }
 */
const TransferPaymentSource = ({ navigation, route }) => {
  const { recipientCBU, recipientName, recipientCUIT, originAccountNumber, settings, amount } =
    route?.params || {};
  const accountBalance = settings?.accountBalance ?? DEFAULT_PAYMENT_SETTINGS.accountBalance;

  const handleContinue = (paymentPayload) => {
    navigation.navigate(SCREEN_NAME.TRANSFER_CONFIRMATION, {
      recipientCBU,
      recipientName,
      recipientCUIT,
      originAccountNumber,
      amount,
      ...paymentPayload,
    });
  };

  return (
    <SafeAreaView style={layout.fillMuted} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="TRANSFERIR DINERO" showBackButton onBackPress={() => navigation.goBack()} />
      <PaymentSourceSelector
        amount={amount}
        settings={settings}
        accountBalance={accountBalance}
        amountLabel="MONTO A TRANSFERIR"
        sectionTitle="CUENTA DE ORIGEN"
        onContinue={handleContinue}
      />
    </SafeAreaView>
  );
};

export default TransferPaymentSource;
