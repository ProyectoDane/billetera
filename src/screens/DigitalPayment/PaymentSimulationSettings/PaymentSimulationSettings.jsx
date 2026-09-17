import React, { useEffect, useState } from 'react';
import { View, TextInput, ScrollView, StatusBar, Switch } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import {
  DEFAULT_PAYMENT_SETTINGS,
  getPaymentSettings,
  savePaymentSettings,
} from '../../../dataAccess/PaymentSimulationSettings';
import { alertNotification } from '../../../utils/functions/alertNotification';
import styles from './styles';
import { useUser } from '../../../context/MoneyContext';
import { colors, layout } from '../../../theme';

/**
 * Valida los campos editables de "Opciones de la simulación". Todos los
 * campos son opcionales (si se dejan vacíos se usa el valor por defecto),
 * pero si el usuario carga un valor, éste debe tener un formato válido.
 * Devuelve un objeto `{ [field]: mensaje }` con un mensaje por cada campo
 * inválido (vacío si no hay errores).
 */
const validateSettings = (settings) => {
  const errors = {};

  if (settings.accountBalance !== '' && settings.accountBalance !== null && settings.accountBalance !== undefined) {
    const normalized = String(settings.accountBalance).replace(',', '.');
    const numericValue = Number(normalized);
    if (Number.isNaN(numericValue) || numericValue < 0) {
      errors.accountBalance = 'Ingresá un monto numérico válido (mayor o igual a 0).';
    }
  }

  if (settings.originAccountNumber) {
    if (!/^\d{22}$/.test(settings.originAccountNumber)) {
      errors.originAccountNumber = 'Debe tener 22 dígitos numéricos (formato CBU/CVU).';
    }
  }

  if (settings.merchantAccountNumber) {
    if (!/^\d{22}$/.test(settings.merchantAccountNumber)) {
      errors.merchantAccountNumber = 'Debe tener 22 dígitos numéricos (formato CBU/CVU).';
    }
  }

  if (settings.merchantCUIT) {
    const digitsOnly = settings.merchantCUIT.replace(/-/g, '');
    if (!/^\d{11}$/.test(digitsOnly)) {
      errors.merchantCUIT = 'Formato inválido. Usá NN-NNNNNNNN-N u 11 dígitos.';
    }
  }

  if (settings.visaEnabled && settings.visaLast3 && !/^\d{3}$/.test(settings.visaLast3)) {
    errors.visaLast3 = 'Debe tener exactamente 3 dígitos.';
  }

  if (settings.masterEnabled && settings.masterLast3 && !/^\d{3}$/.test(settings.masterLast3)) {
    errors.masterLast3 = 'Debe tener exactamente 3 dígitos.';
  }

  return errors;
};

/**
 * Pantalla de "Opciones de la simulación", compartida por los flujos de
 * Transferencia y Pagar con QR, accesible desde el botón "⋯" de
 * TransferAliasEntry y de QRPayFlowSelection. Permite configurar los datos
 * del comercio/destinatario y habilitar los medios de pago financiados
 * (tarjetas VISA/Mastercard y préstamo) que se ofrecerán en TransferAmount y
 * en QRPayPaymentSource.
 */
const PaymentSimulationSettings = ({ navigation }) => {
  const { currentUser } = useUser();
  const userId = currentUser?.id || 1;

  const [settings, setSettings] = useState(DEFAULT_PAYMENT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    (async () => {
      const loaded = await getPaymentSettings(userId);
      setSettings(loaded);
      setLoading(false);
    })();
  }, [userId]);

  const updateField = (field, value) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const handleSave = async () => {
    const validationErrors = validateSettings(settings);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      alertNotification('Revisá los campos marcados en rojo antes de guardar.', 'danger');
      return;
    }
    const normalizedBalance =
      settings.accountBalance === '' || settings.accountBalance === null || settings.accountBalance === undefined
        ? DEFAULT_PAYMENT_SETTINGS.accountBalance
        : Number(String(settings.accountBalance).replace(',', '.'));
    await savePaymentSettings(userId, { ...settings, accountBalance: normalizedBalance });
    alertNotification('Configuración de simulación guardada.', 'success');
    navigation.goBack();
  };

  if (loading) {
    return (
      <SafeAreaView style={layout.fillMuted} edges={['bottom', 'left', 'right']}>
        <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
        <Header title="OPCIONES DE LA SIMULACIÓN" showBackButton onBackPress={() => navigation.goBack()} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={layout.fillMuted} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="OPCIONES DE LA SIMULACIÓN" showBackButton onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Nombre del comercio</Text>
        <TextInput
          style={styles.input}
          value={settings.merchantName}
          onChangeText={(v) => updateField('merchantName', v)}
          placeholder={DEFAULT_PAYMENT_SETTINGS.merchantName}
          placeholderTextColor={colors.placeholder}
        />

        <Text style={styles.sectionTitle}>Saldo en cuenta</Text>
        <TextInput
          style={[styles.input, errors.accountBalance && styles.inputError]}
          value={String(settings.accountBalance ?? '')}
          onChangeText={(v) => updateField('accountBalance', v.replace(/[^0-9.,]/g, ''))}
          placeholder={String(DEFAULT_PAYMENT_SETTINGS.accountBalance)}
          placeholderTextColor={colors.placeholder}
          keyboardType="numeric"
        />
        {errors.accountBalance ? (
          <Text style={styles.errorText}>{errors.accountBalance}</Text>
        ) : (
          <Text style={styles.helperText}>
            Saldo usado para simular pagos con &quot;Caja de ahorro / Dinero en cuenta&quot;. Si se
            deja vacío, se usa el valor por defecto.
          </Text>
        )}

        <Text style={styles.sectionTitle}>Número de cuenta origen</Text>
        <TextInput
          style={[styles.input, errors.originAccountNumber && styles.inputError]}
          value={settings.originAccountNumber}
          onChangeText={(v) => updateField('originAccountNumber', v)}
          placeholder={DEFAULT_PAYMENT_SETTINGS.originAccountNumber}
          placeholderTextColor={colors.placeholder}
          keyboardType="numeric"
        />
        {errors.originAccountNumber ? (
          <Text style={styles.errorText}>{errors.originAccountNumber}</Text>
        ) : (
          <Text style={styles.helperText}>Si se deja vacío, se usa el valor por defecto.</Text>
        )}

        <Text style={styles.sectionTitle}>CUIT del comercio</Text>
        <TextInput
          style={[styles.input, errors.merchantCUIT && styles.inputError]}
          value={settings.merchantCUIT}
          onChangeText={(v) => updateField('merchantCUIT', v)}
          placeholder={DEFAULT_PAYMENT_SETTINGS.merchantCUIT}
          placeholderTextColor={colors.placeholder}
        />
        {errors.merchantCUIT ? (
          <Text style={styles.errorText}>{errors.merchantCUIT}</Text>
        ) : (
          <Text style={styles.helperText}>Si se deja vacío, se usa el valor por defecto.</Text>
        )}

        <Text style={styles.sectionTitle}>Número de cuenta del comercio</Text>
        <TextInput
          style={[styles.input, errors.merchantAccountNumber && styles.inputError]}
          value={settings.merchantAccountNumber}
          onChangeText={(v) => updateField('merchantAccountNumber', v)}
          placeholder={DEFAULT_PAYMENT_SETTINGS.merchantAccountNumber}
          placeholderTextColor={colors.placeholder}
          keyboardType="numeric"
        />
        {errors.merchantAccountNumber ? (
          <Text style={styles.errorText}>{errors.merchantAccountNumber}</Text>
        ) : (
          <Text style={styles.helperText}>Si se deja vacío, se usa el valor por defecto.</Text>
        )}

        <Text style={styles.sectionTitle}>Medios de pago financiados</Text>

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Habilitar Tarjeta de Crédito VISA</Text>
          <Switch
            value={settings.visaEnabled}
            onValueChange={(v) => updateField('visaEnabled', v)}
          />
        </View>
        {settings.visaEnabled && (
          <View style={styles.last3Wrapper}>
            <TextInput
              style={[styles.input, errors.visaLast3 && styles.inputError]}
              value={settings.visaLast3}
              onChangeText={(v) => updateField('visaLast3', v.replace(/[^0-9]/g, '').slice(0, 3))}
              placeholder="Últimos 3 dígitos"
              placeholderTextColor={colors.placeholder}
              keyboardType="numeric"
              maxLength={3}
            />
            {errors.visaLast3 && <Text style={styles.errorText}>{errors.visaLast3}</Text>}
          </View>
        )}

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Habilitar Tarjeta de Crédito Mastercard</Text>
          <Switch
            value={settings.masterEnabled}
            onValueChange={(v) => updateField('masterEnabled', v)}
          />
        </View>
        {settings.masterEnabled && (
          <View style={styles.last3Wrapper}>
            <TextInput
              style={[styles.input, errors.masterLast3 && styles.inputError]}
              value={settings.masterLast3}
              onChangeText={(v) => updateField('masterLast3', v.replace(/[^0-9]/g, '').slice(0, 3))}
              placeholder="Últimos 3 dígitos"
              placeholderTextColor={colors.placeholder}
              keyboardType="numeric"
              maxLength={3}
            />
            {errors.masterLast3 && <Text style={styles.errorText}>{errors.masterLast3}</Text>}
          </View>
        )}

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Habilitar Préstamo</Text>
          <Switch
            value={settings.loanEnabled}
            onValueChange={(v) => updateField('loanEnabled', v)}
          />
        </View>

        <View style={styles.buttonWrapper}>
          <ActionButton variant="primaryFull" text="GUARDAR" onPress={handleSave} fullWidth={true} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PaymentSimulationSettings;
