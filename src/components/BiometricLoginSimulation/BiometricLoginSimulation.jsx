import React, { useState } from 'react';
import { View, ScrollView, TextInput } from 'react-native';
import Text from '../Text';
import * as LocalAuthentication from 'expo-local-authentication';
import ActionButton from '../ActionButton';
import styles from './styles';
import { SCREEN_NAME } from '../../constants';
import { colors } from '../../theme';
import DigitalScreen from '../DigitalScreen';

const BiometricLoginSimulation = ({
  navigation,
  icon: Icon,
  method,
  promptMessage,
  buttonText,
  failureMessage,
  errorMessage,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState(null);

  const handleAuthenticate = async () => {
    setError(null);
    setIsScanning(true);
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage,
        cancelLabel: 'Cancelar',
      });
      setIsScanning(false);
      if (result.success) {
        navigation.replace(SCREEN_NAME.PRACTICE_RESULT, { method, outcome: 'success' });
        return;
      }
      if (result.error === 'user_cancel' || result.error === 'system_cancel') {
        return;
      }
      setError(failureMessage);
    } catch (_err) {
      setIsScanning(false);
      setError(errorMessage);
    }
  };

  return (
    <DigitalScreen title="INGRESAR A LA APP" muted={false}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.walletBadge}>
          <Icon width={36} height={36} />
        </View>
        <Text style={styles.title}>Ingresá a tu billetera virtual</Text>

        <View style={styles.formWrapper}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Usuario</Text>
            <TextInput
              style={styles.input}
              placeholder="Ingresá tu usuario"
              placeholderTextColor={colors.placeholder}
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
              placeholderTextColor={colors.placeholder}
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

        <View style={[styles.methodCircle, isScanning && styles.scanningCircle]}>
          <Icon width={56} height={56} />
        </View>

        {error && <Text style={styles.errorText}>{error}</Text>}

        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text={buttonText}
            onPress={handleAuthenticate}
            disabled={isScanning}
            grow
          />
          <ActionButton
            variant="tertiary"
            text="CERRAR"
            onPress={() => navigation.goBack()}
            grow
          />
        </View>
      </ScrollView>
    </DigitalScreen>
  );
};

export default BiometricLoginSimulation;
