import React, { useState } from 'react';
import { View, Text, ScrollView, StatusBar, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as LocalAuthentication from 'expo-local-authentication';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import FingerprintIcon from '../../../../assets/v2-raw/huella-digital.svg';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';

/**
 * Pantalla "tipo login de billetera" para el simulacro de ingreso con huella
 * (flujo "Quiero practicar"). Los campos Usuario/Contraseña son solo mock —no
 * validan ni envían nada— ya que el objetivo es practicar el desbloqueo con
 * huella digital real del dispositivo vía `expo-local-authentication`.
 */
const FingerprintLogin = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState(null);

  const handleFingerprintLogin = async () => {
    setError(null);
    setIsScanning(true);
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Autenticá tu huella',
        cancelLabel: 'Cancelar',
      });
      setIsScanning(false);
      if (result.success) {
        navigation.replace(SCREEN_NAME.PRACTICE_RESULT, { method: 'fingerprint', outcome: 'success' });
        return;
      }
      // El usuario canceló el prompt a propósito: no es un error de lectura.
      if (result.error === 'user_cancel' || result.error === 'system_cancel') {
        return;
      }
      setError('No se pudo autenticar la huella. Intentá otra vez.');
    } catch (_err) {
      setIsScanning(false);
      setError('Ocurrió un error con el sensor de huellas.');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="INGRESAR A LA APP" showBackButton={true} onBackPress={() => navigation.goBack()} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.walletBadge}>
          <FingerprintIcon width={36} height={36} />
        </View>
        <Text style={styles.title}>Ingresá a tu billetera virtual</Text>

        <View style={styles.formWrapper}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Usuario</Text>
            <TextInput
              style={styles.input}
              placeholder="Ingresá tu usuario"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Contraseña</Text>
            <TextInput
              style={styles.input}
              placeholder="Ingresá tu contraseña"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>
        </View>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>O</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={[styles.fingerprintCircle, isScanning && styles.scanningCircle]}>
          <FingerprintIcon width={56} height={56} />
        </View>

        {error && <Text style={styles.errorText}>{error}</Text>}

        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text="INGRESAR CON HUELLA"
            onPress={handleFingerprintLogin}
            disabled={isScanning}
            fullWidth={false}
          />
          <ActionButton
            variant="tertiary"
            text="CERRAR"
            onPress={() => navigation.goBack()}
            fullWidth={false}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default FingerprintLogin;
