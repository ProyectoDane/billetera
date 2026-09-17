import React, { useState } from 'react';
import { View, TextInput, ScrollView, StatusBar, Alert } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import Spinner from '../../../components/Spinner';
import TipMessage from '../../../components/TipMessage';
import { isCBU, isValidCbuOrAlias } from '../../../utils/functions/cbuAliasValidation';
import { getPaymentSettings, DEFAULT_PAYMENT_SETTINGS } from '../../../dataAccess/PaymentSimulationSettings';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { useUser } from '../../../context/MoneyContext';
import { colors, typography } from '../../../theme';

/**
 * Paso 1 del flujo funcional de "Pagar con Transferencia" (modo práctica):
 * ingreso de CBU o ALIAS de la cuenta destino. Simula 2 segundos de
 * "procesamiento" y navega a TransferRecipient con los datos del destinatario
 * (según lo configurado en PaymentSimulationSettings, con valores por
 * defecto si no hay configuración propia).
 */
const TransferAliasEntry = ({ navigation }) => {
  const { currentUser } = useUser();
  const userId = currentUser?.id || 1;

  const [value, setValue] = useState('');
  const [touched, setTouched] = useState(false);
  const [processing, setProcessing] = useState(false);

  const isValid = isValidCbuOrAlias(value);

  const handleMenuPress = () => {
    Alert.alert('Opciones de la simulación', undefined, [
      {
        text: 'Configurar simulación',
        onPress: () => navigation.navigate(SCREEN_NAME.PAYMENT_SIMULATION_SETTINGS),
      },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  const handleContinue = async () => {
    if (!isValid) {
      setTouched(true);
      return;
    }

    setProcessing(true);
    const settings = (await getPaymentSettings(userId)) || DEFAULT_PAYMENT_SETTINGS;

    setTimeout(() => {
      setProcessing(false);
      navigation.navigate(SCREEN_NAME.TRANSFER_RECIPIENT, {
        cbuOrAlias: value.trim(),
        recipientCBU: isCBU(value) ? value.trim() : settings.merchantAccountNumber,
        recipientName: settings.merchantName,
        recipientCUIT: settings.merchantCUIT,
        originAccountNumber: settings.originAccountNumber,
        settings,
      });
    }, 2000);
  };

  if (processing) {
    return (
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
        <Header title="TRANSFERIR DINERO" showBackButton={false} />
        <View style={styles.spinnerWrapper}>
          <Spinner size="large" color={colors.brand} />
          <Text style={styles.processingText}>Buscando datos del destinatario...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header
        title="TRANSFERIR DINERO"
        showBackButton
        onBackPress={() => navigation.goBack()}
        onMenuPress={handleMenuPress}
      />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.label}>INGRESÁ EL CBU O ALIAS DE LA CUENTA DESTINO</Text>
          <TextInput
            testID="transfer-alias-input"
            style={[styles.input, touched && !isValid && styles.inputError]}
            value={value}
            onChangeText={setValue}
            onBlur={() => setTouched(true)}
            placeholder="Ej: mi.alias.cbu o 22 dígitos"
            placeholderTextColor={colors.placeholder}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {touched && !isValid && (
            <Text style={styles.errorText}>
              INGRESÁ UN CBU VÁLIDO (22 DÍGITOS) O UN ALIAS VÁLIDO (6 A 20 CARACTERES)
            </Text>
          )}
        </View>

        <TipMessage
          title="¿NECESITAS AYUDA?"
          message="ESTA ES UNA TRANSFERENCIA DE PRÁCTICA: NO SE VA A DESCONTAR DINERO DE TU BILLETERA."
          containerStyle={{ marginBottom: 25 }}
          textStyle={{ fontSize: typography.size.sm, lineHeight: 18 }}
        />

        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text="SIGUIENTE"
            testID="transfer-alias-next-button"
            onPress={handleContinue}
            disabled={touched && !isValid}
            fullWidth={true}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TransferAliasEntry;
