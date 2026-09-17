import React, { useEffect, useState, useRef } from 'react';
import { View, StatusBar, Animated, Easing, Pressable } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import * as LocalAuthentication from 'expo-local-authentication';
import ActionButton from '../../../components/ActionButton';
import styles from './styles';
import FingerprintIcon from '../../../../assets/v2-raw/huella-digital.svg';
import { colors, layout } from '../../../theme';

const FingerprintEntry = ({ navigation }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [success, setSuccess] = useState(false);
  const [authAvailable, setAuthAvailable] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [pulseAnim] = useState(() => new Animated.Value(1));
  const holdTimer = useRef(null);
  const holdThreshold = 700;
  const performScan = async (isAvailable = authAvailable) => {
    if (success) {
      navigation.goBack();
      return;
    }
    setAuthError(null);
    setIsScanning(true);
    setSuccess(false);
    if (!isAvailable) return;
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Autenticá tu huella',
        cancelLabel: 'Cancelar',
      });
      if (result.success) {
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.12, duration: 220, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1.0, duration: 220, useNativeDriver: true }),
        ]).start();
        setSuccess(true);
        setTimeout(() => navigation.goBack(), 700);
        return;
      }
      setAuthError('No se pudo autenticar la huella');
      setIsScanning(false);
    } catch (_err) {
      setAuthError('Error en el sensor');
      setIsScanning(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      let available = false;
      try {
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();
        available = Boolean(hasHardware && isEnrolled);
      } catch (_err) {
        available = false;
      }
      if (!mounted) return;
      setAuthAvailable(available);
      if (available) {
        performScan(available);
      } else {
        setIsScanning(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let pulseLoop;
    if (isScanning && !success) {
      pulseLoop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.06,
            duration: 450,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          }),
          Animated.timing(pulseAnim, {
            toValue: 1.0,
            duration: 450,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          }),
        ]),
      );
      pulseLoop.start();
    } else {
      Animated.timing(pulseAnim, { toValue: 1.0, duration: 150, useNativeDriver: true }).start();
    }
    return () => {
      if (pulseLoop) pulseLoop.stop();
    };
  }, [isScanning, success, navigation, authAvailable, pulseAnim]);

  const onSensorPressIn = () => {
    setAuthError(null);
    setIsScanning(true);
    setSuccess(false);
    if (authAvailable) {
      performScan();
    } else {
      if (holdTimer.current) clearTimeout(holdTimer.current);
      holdTimer.current = setTimeout(() => {
        setSuccess(true);
        setIsScanning(false);
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.12, duration: 220, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1.0, duration: 220, useNativeDriver: true }),
        ]).start();
        setTimeout(() => navigation.goBack(), 700);
      }, holdThreshold);
    }
  };

  const onSensorPressOut = () => {
    if (holdTimer.current) {
      clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
    if (!success && !authAvailable) {
      setIsScanning(false);
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  const handleRetry = () => {
    setAuthError(null);
    setIsScanning(true);
    setSuccess(false);
    (async () => {
      try {
        await performScan();
      } catch (_e) {}
    })();
  };

  return (
    <SafeAreaView style={layout.fillSurface} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="INGRESAR CON HUELLA" showBackButton onBackPress={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.title}>Posicioná tu dedo en el sensor</Text>
        <Text style={styles.subtitle}>Mantené el dedo hasta que termine el escaneo</Text>
        <View style={styles.sensorContainer}>
          <Pressable onPressIn={onSensorPressIn} onPressOut={onSensorPressOut} style={styles.pressableSensor}>
            <Animated.View
              style={[styles.fingerprintCircle, success && styles.successBorder, { transform: [{ scale: pulseAnim }] }]}
            >
              <FingerprintIcon width={72} height={72} />
            </Animated.View>
          </Pressable>
          <View style={styles.progressArea}>
            {success && (
              <View style={styles.progressBarBackground}>
                <View style={[styles.progressBarFill, { width: `100%` }]} />
              </View>
            )}
            <Text style={styles.progressText}>
              {authAvailable && isScanning ? 'Escaneando...' : success ? 'Autenticado' : ''}
            </Text>

            {!authAvailable && !success && (
              <Text style={styles.errorText}>Sensor no disponible. Enrolá una huella.</Text>
            )}
            {authError && <Text style={styles.errorText}>{authError}</Text>}
          </View>
        </View>

        <View style={authAvailable ? styles.buttonWrapper : styles.centeredButtonWrapper}>
          {authAvailable && (
            <ActionButton variant="outline" text="REINTENTAR" onPress={handleRetry} fullWidth={false} />
          )}
          <ActionButton
            variant={authAvailable ? 'tertiary' : 'outline'}
            text="CANCELAR"
            onPress={handleCancel}
            fullWidth={false}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default FingerprintEntry;
