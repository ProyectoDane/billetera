import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TextInput, ScrollView, StatusBar, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import { AddRemoveContext } from '../../WalletLearning/AddRemove/AddRemoveContext';
import {
  DEFAULT_TRANSFER_SETTINGS,
  getTransferSettings,
  saveTransferSettings,
} from '../../../dataAccess/TransferSimulationSettings';
import { toastNotification } from '../../../utils/functions/toastNotifcation';
import styles from './styles';

/**
 * Pantalla de "Opciones de la simulación" del flujo de transferencia,
 * accesible desde el botón "⋯" de TransferAliasEntry. Permite configurar los
 * datos del comercio/destinatario y habilitar los medios de pago financiados
 * (tarjetas VISA/Mastercard y préstamo) que se ofrecerán en TransferAmount.
 */
const TransferSimulationSettings = ({ navigation }) => {
  const { currentUser } = useContext(AddRemoveContext);
  const userId = currentUser?.id || 1;

  const [settings, setSettings] = useState(DEFAULT_TRANSFER_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const loaded = await getTransferSettings(userId);
      setSettings(loaded);
      setLoading(false);
    })();
  }, [userId]);

  const updateField = (field, value) => setSettings((prev) => ({ ...prev, [field]: value }));

  const handleSave = async () => {
    await saveTransferSettings(userId, settings);
    toastNotification('Configuración de simulación guardada.', 'success');
    navigation.goBack();
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
        <Header title="OPCIONES DE LA SIMULACIÓN" showBackButton onBackPress={() => navigation.goBack()} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="OPCIONES DE LA SIMULACIÓN" showBackButton onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Nombre del comercio</Text>
        <TextInput
          style={styles.input}
          value={settings.merchantName}
          onChangeText={(v) => updateField('merchantName', v)}
          placeholder={DEFAULT_TRANSFER_SETTINGS.merchantName}
          placeholderTextColor="#bbb"
        />

        <Text style={styles.sectionTitle}>Número de cuenta origen</Text>
        <TextInput
          style={styles.input}
          value={settings.originAccountNumber}
          onChangeText={(v) => updateField('originAccountNumber', v)}
          placeholder={DEFAULT_TRANSFER_SETTINGS.originAccountNumber}
          placeholderTextColor="#bbb"
          keyboardType="numeric"
        />
        <Text style={styles.helperText}>Si se deja vacío, se usa el valor por defecto.</Text>

        <Text style={styles.sectionTitle}>CUIT del comercio</Text>
        <TextInput
          style={styles.input}
          value={settings.merchantCUIT}
          onChangeText={(v) => updateField('merchantCUIT', v)}
          placeholder={DEFAULT_TRANSFER_SETTINGS.merchantCUIT}
          placeholderTextColor="#bbb"
        />
        <Text style={styles.helperText}>Si se deja vacío, se usa el valor por defecto.</Text>

        <Text style={styles.sectionTitle}>Número de cuenta del comercio</Text>
        <TextInput
          style={styles.input}
          value={settings.merchantAccountNumber}
          onChangeText={(v) => updateField('merchantAccountNumber', v)}
          placeholder={DEFAULT_TRANSFER_SETTINGS.merchantAccountNumber}
          placeholderTextColor="#bbb"
          keyboardType="numeric"
        />
        <Text style={styles.helperText}>Si se deja vacío, se usa el valor por defecto.</Text>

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
              style={styles.input}
              value={settings.visaLast3}
              onChangeText={(v) => updateField('visaLast3', v.replace(/[^0-9]/g, '').slice(0, 3))}
              placeholder="Últimos 3 dígitos"
              placeholderTextColor="#bbb"
              keyboardType="numeric"
              maxLength={3}
            />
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
              style={styles.input}
              value={settings.masterLast3}
              onChangeText={(v) => updateField('masterLast3', v.replace(/[^0-9]/g, '').slice(0, 3))}
              placeholder="Últimos 3 dígitos"
              placeholderTextColor="#bbb"
              keyboardType="numeric"
              maxLength={3}
            />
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

export default TransferSimulationSettings;
