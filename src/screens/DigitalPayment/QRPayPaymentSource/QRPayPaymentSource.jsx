import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import PaymentSourceSelector from '../PaymentSourceSelector';
import { DEFAULT_PAYMENT_SETTINGS } from '../../../dataAccess/PaymentSimulationSettings';
import { SCREEN_NAME } from '../../../constants';
import { colors, layout } from '../../../theme';

/**
 * Nuevo paso del flujo de práctica "Pagar con QR": una vez escaneado el
 * código (con saldo pre-cargado o monto ingresado a mano), se ofrecen los
 * mismos medios de pago que en el flujo de Transferencia (dinero en cuenta,
 * Préstamo, VISA, Mastercard), usando el selector compartido
 * (`PaymentSourceSelector`) y la configuración compartida
 * (`PaymentSimulationSettings`). El saldo mostrado y validado para "Caja de
 * ahorro" es el "Saldo en cuenta" configurado en `PaymentSimulationSettings`
 * (independiente del dinero físico de "Mi Billetera").
 *
 * route.params = { merchant, amount, settings }
 */
const QRPayPaymentSource = ({ navigation, route }) => {
  const { merchant, amount, settings } = route?.params || {};
  const accountBalance = settings?.accountBalance ?? DEFAULT_PAYMENT_SETTINGS.accountBalance;

  const handleContinue = (paymentPayload) => {
    navigation.navigate(SCREEN_NAME.QR_PAY_CONFIRMATION, {
      merchant,
      amount,
      ...paymentPayload,
    });
  };

  return (
    <SafeAreaView style={layout.fillMuted} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="PAGAR CON QR" showBackButton onBackPress={() => navigation.goBack()} />
      <PaymentSourceSelector
        amount={amount}
        settings={settings}
        accountBalance={accountBalance}
        amountLabel="MONTO A PAGAR"
        sectionTitle="CÓMO QUERÉS PAGAR"
        onContinue={handleContinue}
      />
    </SafeAreaView>
  );
};

export default QRPayPaymentSource;
