import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';

import Text from '../../../components/Text';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import FaceIcon from '../../../../assets/v2-raw/fi-rs-smile.svg';
import { colors, layout } from '../../../theme';
import styles from './styles';

const HOLD_MS = 700;
const SCAN_MS = 700;
const EXIT_DELAY_MS = 700;

const OVERLAY_BY_STATUS = {
  idle: styles.overlayRed,
  scanning: styles.overlayYellow,
  done: styles.overlayGreen,
};

const PROGRESS_BY_STATUS = {
  idle: '',
  scanning: 'Escaneando...',
  done: 'Autenticado',
};

const DENIED_MESSAGE = 'Permisos de cámara denegados. Activá la cámara para usar la simulación.';

const FaceEntry = ({ navigation }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [status, setStatus] = useState('idle');
  const [pulse] = useState(() => new Animated.Value(1));
  const timers = useRef([]);

  const granted = permission?.granted === true || permission?.status === 'granted';

  const later = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  };

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    if (status !== 'scanning') {
      Animated.timing(pulse, { toValue: 1, duration: 150, useNativeDriver: true }).start();
      return undefined;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.06, duration: 450, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
        Animated.timing(pulse, { toValue: 1, duration: 450, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [status, pulse]);

  const succeed = () => {
    setStatus('done');
    Animated.sequence([
      Animated.timing(pulse, { toValue: 1.12, duration: 220, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 1, duration: 220, useNativeDriver: true }),
    ]).start();
    later(() => navigation.goBack(), EXIT_DELAY_MS);
  };

  const simulateScan = () => {
    if (status === 'done') return;
    setStatus('scanning');
    later(succeed, SCAN_MS);
  };

  const holdTimer = useRef(null);
  const startHold = () => {
    clearTimeout(holdTimer.current);
    holdTimer.current = later(succeed, HOLD_MS);
  };
  const cancelHold = () => clearTimeout(holdTimer.current);

  const retryPermission = async () => {
    try {
      await requestPermission();
    } catch (error) {
      console.log('Camera permission request failed', error);
    }
  };

  const pulseStyle = { transform: [{ scale: pulse }] };

  return (
    <SafeAreaView style={layout.fillSurface} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="INGRESAR CON RECONOCIMIENTO FACIAL" showBackButton onBackPress={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.title}>Posicioná tu rostro en el cuadro</Text>
        <Text style={styles.subtitle}>Mantené la cara dentro hasta que termine el escaneo</Text>
        <View style={styles.sensorContainer}>
          {granted ? (
            <View style={styles.cameraWrapper}>
              <Pressable onPressIn={startHold} onPressOut={cancelHold}>
                <CameraView style={styles.camera} facing="front" mirror />
              </Pressable>
              <Animated.View style={[styles.overlayIcon, status === 'done' && styles.successBorder, pulseStyle]} />
              <View style={[styles.overlayCircle, OVERLAY_BY_STATUS[status]]} />
            </View>
          ) : (
            <View style={styles.unavailable}>
              <View style={[styles.cameraWrapper, layout.center]}>
                <Animated.View style={[styles.fingerprintCircle, status === 'done' && styles.successBorder, pulseStyle]}>
                  <FaceIcon width={72} height={72} />
                </Animated.View>
              </View>
              <Text style={styles.unavailableText}>
                La cámara no está disponible para vista previa en este runtime. Podés simular la detección o verificar permisos.
              </Text>
              <View style={styles.unavailableActions}>
                <ActionButton variant="tertiary" text="Reintentar permisos" onPress={retryPermission} />
              </View>
            </View>
          )}
          <View style={styles.progressArea}>
            {status === 'done' && (
              <View style={styles.progressBarBackground}>
                <View style={styles.progressBarFill} />
              </View>
            )}
            <Text style={styles.progressText}>{PROGRESS_BY_STATUS[status]}</Text>
            {!granted && status !== 'done' && <Text style={styles.errorText}>{DENIED_MESSAGE}</Text>}
          </View>
        </View>
        <View style={styles.buttonWrapper}>
          <ActionButton variant="primaryFull" text="ACCEDER" onPress={simulateScan} grow />
          <ActionButton variant="outline" text="CANCELAR" onPress={() => navigation.goBack()} grow />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default FaceEntry;
