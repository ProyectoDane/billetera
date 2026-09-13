import React, { useEffect, useState, useRef, useMemo } from 'react';
import { View, Text, StatusBar, Animated, Easing, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as CameraModule from 'expo-camera';
import { useCameraPermissions } from 'expo-camera';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import styles from './styles';
import FaceIcon from '../../../../assets/v2-raw/fi-rs-smile.svg';
const FaceEntry = ({ navigation }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [success, setSuccess] = useState(false);
  const [cameraPermission, setCameraPermission] = useState(null);
  const cameraRef = useRef(null);
  const [faceStatus, setFaceStatus] = useState('none');
  const stableTimeoutRef = useRef(null);
  // eslint-disable-next-line react-hooks/refs
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const holdTimer = useRef(null);
  const holdThreshold = 700;
  const autoStarted = useRef(false);
  const CM = useMemo(() => CameraModule || {}, []);
  const resolveComponent = (mod) => {
    if (!mod) return null;
    if (typeof mod === 'function') return mod;
    if (mod.default && typeof mod.default === 'function') return mod.default;
    if (mod.Camera && typeof mod.Camera === 'function') return mod.Camera;
    if (mod.CameraView && typeof mod.CameraView === 'function') return mod.CameraView;
    try {
      for (const [k, v] of Object.entries(mod)) {
        if (!k || !v || typeof v !== 'function') continue;
        if (/permission|permissions|request|get|scan|microphone|microfone/i.test(k)) continue;
        if (k === 'Camera' || k === 'CameraView') return v;
        const fnName = (v && v.name) || '';
        if (/^[A-Z]/.test(fnName) || /^[A-Z]/.test(k)) return v;
      }
    } catch (_e) {
    }
    return null;
  };
  const CameraComponent = resolveComponent(
    (CM && CM.CameraView) ||
    (CM && CM.Camera) ||
    (CM && CM.default && CM.default.CameraView) ||
    (CM && CM.default && CM.default.Camera) ||
    CM
  );
  const cameraAvailable = Boolean(CameraComponent && typeof CameraComponent === 'function');
  const FaceIconComponent = resolveComponent(FaceIcon);
  const cameraFrontType = (CM['CameraType'] && CM['CameraType'].front)
    || (CM['Constants'] && CM['Constants'].Type && CM['Constants'].Type.front)
    || (CameraComponent && CameraComponent.Constants && CameraComponent.Constants.Type && CameraComponent.Constants.Type.front)
    || (CM.Camera && CM.Camera.Constants && CM.Camera.Constants.Type && CM.Camera.Constants.Type.front)
    || 'front';
  const resolveCameraModule = (mod) => {
    if (!mod) return null;
    if (typeof mod.requestCameraPermissionsAsync === 'function') return mod;
    if (mod.default && typeof mod.default.requestCameraPermissionsAsync === 'function') return mod.default;
    if (mod.Camera && typeof mod.Camera.requestCameraPermissionsAsync === 'function') return mod.Camera;
    return null;
  };
  const cameraModule = resolveCameraModule(CameraModule);
  const [hookPermission] = useCameraPermissions();
  const STABILITY_MS = 700;
  const [cameraType, setCameraType] = useState(cameraFrontType);
  const [cameraKey, setCameraKey] = useState(`camera-${cameraFrontType}`);
  const [selectedDevice, setSelectedDevice] = useState(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (cameraFrontType && cameraType !== cameraFrontType) setCameraType(cameraFrontType);
    if (cameraFrontType && cameraKey !== `camera-${cameraFrontType}`) setCameraKey(`camera-${cameraFrontType}`);
  }, [CameraComponent, CM, FaceIconComponent, cameraAvailable, cameraFrontType, cameraType, cameraKey]);
  const cameraProps = useMemo(() => {
    const props = {};
    if (selectedDevice) {
      props.device = selectedDevice;
      const id = selectedDevice.id || selectedDevice.deviceId || selectedDevice.name || selectedDevice.device;
      if (id) props.deviceId = id;
      if (id && !props.deviceId) props.deviceId = id;
    }
    const cc = (CameraComponent && CameraComponent.Constants) || (CM && CM.Camera && CM.Camera.Constants) || (CM && CM.Constants);
    const ccFront = (cc && cc.Type && cc.Type.front) || cameraFrontType;
    const isCameraView = CameraComponent && (CameraComponent.name === 'CameraView' || CameraComponent.displayName === 'CameraView');
    props.facing = ccFront || 'front';
    props.type = ccFront || 'front';
    props.cameraType = ccFront || 'front';
    props.facingMode = (String(ccFront || 'front').toLowerCase().includes('front') ? 'user' : 'environment');
    props.mirror = true;
    if (!isCameraView && cc && cc.Type && cc.Type.front) {
      props.type = cc.Type.front;
    }
    return props;
  }, [selectedDevice, CameraComponent, CM, cameraFrontType]);
  useEffect(() => {
    try {
      const cc = (CameraComponent && CameraComponent.Constants) || (CM && CM.Camera && CM.Camera.Constants) || (CM && CM.Constants);
      const ccFront = (cc && cc.Type && cc.Type.front) || cameraFrontType;
      const isFrontPlanned = cameraProps && (cameraProps.facing === ccFront || String(cameraProps.type) === String(ccFront) || cameraProps.facing === 'front' || String(cameraProps.type) === 'front');
      if (CameraComponent && isFrontPlanned) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCameraKey(`camera-enforce-front-${Date.now()}`);
      }
    } catch (_e) {  }
  }, [CameraComponent, cameraProps, cameraFrontType, CM]);
  useEffect(() => {
    if (selectedDevice && (selectedDevice.position === 'front' || selectedDevice.position === 'user')) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (cameraType !== cameraFrontType) setCameraType(cameraFrontType);
      if (cameraKey !== `camera-${selectedDevice.id || cameraFrontType}`) setCameraKey(`camera-${selectedDevice.id || cameraFrontType}`);
    } else if (!selectedDevice && cameraFrontType && cameraType !== cameraFrontType) {
      setCameraType(cameraFrontType);
      setCameraKey(`camera-${cameraFrontType}`);
    }
  }, [selectedDevice, cameraFrontType, cameraKey, cameraType]);
  useEffect(() => {
    (async () => {
      try {
        const getDevices = (cameraModule && cameraModule.getAvailableCameraDevicesAsync) || (CM && CM.getAvailableCameraDevicesAsync) || (CM && CM.default && CM.default.getAvailableCameraDevicesAsync) || (cameraModule && cameraModule.getAvailableCameraDevices) || (CM && CM.getAvailableCameraDevices) || (CM && CM.default && CM.default.getAvailableCameraDevices);
        if (typeof getDevices === 'function') {
          try {
            const devices = await getDevices();
            if (devices && devices.length > 0) {
              const isFrontCandidate = (d) => {
                if (!d) return false;
                const pos = (d.position || d.facingMode || d.position || '').toString().toLowerCase();
                if (pos === 'front' || pos === 'user' || pos === 'front-facing') return true;
                const meta = `${d.label || d.name || ''}`.toLowerCase();
                if (meta.includes('front') || meta.includes('user') || meta.includes('frontal')) return true;
                return false;
              };
              const frontDevice = devices.find(isFrontCandidate) || devices.find(d => d.position === 'front');
              const backDevice = devices.find(d => (d.position === 'back' || d.position === 'environment')) || devices.find(d => d.position === 'back');
              if (frontDevice && (!selectedDevice || selectedDevice.position !== 'front')) {
                setSelectedDevice(frontDevice);
                if (cameraFrontType && cameraType !== cameraFrontType) setCameraType(cameraFrontType);
                if (cameraKey !== `camera-${cameraFrontType}`) setCameraKey(`camera-${cameraFrontType}`);
              }
              else if (backDevice && (!selectedDevice || selectedDevice.position !== 'back')) {
                setSelectedDevice(backDevice);
              }
            }
          } catch (_e) {
          }
        }
      } catch (_e) {  }
    })();
  }, [cameraModule, CM, selectedDevice, cameraFrontType, cameraType, cameraKey]);
  useEffect(() => {
    if (autoStarted.current) return;
    if (cameraPermission && !cameraAvailable) {
      autoStarted.current = true;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsScanning(true);
    }
  }, [cameraPermission, cameraAvailable]);
  useEffect(() => {
    let pulseLoop;
    if (isScanning && !success) {
      pulseLoop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.06, duration: 450, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
          Animated.timing(pulseAnim, { toValue: 1.0, duration: 450, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
        ])
      );
      pulseLoop.start();
    } else {
      Animated.timing(pulseAnim, { toValue: 1.0, duration: 150, useNativeDriver: true }).start();
    }
    return () => { if (pulseLoop) pulseLoop.stop(); };
  }, [isScanning, success, navigation, pulseAnim]);
  useEffect(() => {
    if (hookPermission) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCameraPermission(hookPermission.status === 'granted');
      return;
    }
    (async () => {
      try {
        const requestFunc = (cameraModule && cameraModule['requestCameraPermissionsAsync']) || (CM && CM['requestCameraPermissionsAsync']) || (CM && CM.default && CM.default['requestCameraPermissionsAsync']);
        if (typeof requestFunc === 'function') {
          const { status } = await requestFunc();
          setCameraPermission(status === 'granted');
        } else {
          setCameraPermission(false);
        }
      } catch (_e) {
        setCameraPermission(false);
      }
    })();
  }, [cameraModule, CM, cameraFrontType, hookPermission]);
  const simulateScan = () => {
    if (success) return;
    setFaceStatus('stabilizing');
    setIsScanning(true);
    setTimeout(() => {
      setFaceStatus('stable');
      setSuccess(true);
      setIsScanning(false);
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.12, duration: 220, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1.0, duration: 220, useNativeDriver: true }),
      ]).start();
      setTimeout(() => navigation.goBack(), 700);
    }, STABILITY_MS);
  };
  const requestCameraPermission = async () => {
    try {
      const requestFunc = (cameraModule && cameraModule['requestCameraPermissionsAsync']) || (CM && CM['requestCameraPermissionsAsync']) || (CM && CM.default && CM.default['requestCameraPermissionsAsync']);
      if (typeof requestFunc === 'function') {
        const { status } = await requestFunc();
        setCameraPermission(status === 'granted');
        return status === 'granted';
      }
    } catch (_e) {  }
    setCameraPermission(false);
    return false;
  };
  const handleCancel = () => { navigation.goBack(); };
  useEffect(() => {
    if (!cameraPermission) return;
    if (cameraAvailable) return;
    if (success) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFaceStatus('none');
    setFaceStatus('stabilizing');
    if (stableTimeoutRef.current) clearTimeout(stableTimeoutRef.current);
    stableTimeoutRef.current = setTimeout(() => {
      setFaceStatus('stable');
      setSuccess(true);
      setIsScanning(false);
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.12, duration: 220, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1.0, duration: 220, useNativeDriver: true }),
      ]).start();
      setTimeout(() => navigation.goBack(), 700);
    }, STABILITY_MS + 600);
    return () => {
      if (stableTimeoutRef.current) { clearTimeout(stableTimeoutRef.current); stableTimeoutRef.current = null; }
    };
  }, [cameraPermission, cameraAvailable, success, navigation, pulseAnim]);
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="INGRESAR CON RECONOCIMIENTO FACIAL" showBackButton onBackPress={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.title}>Posicioná tu rostro en el cuadro</Text>
        <Text style={styles.subtitle}>Mantené la cara dentro hasta que termine el escaneo</Text>
        <View style={styles.sensorContainer}>
          {cameraPermission && cameraAvailable ? (
            <>
              <View style={styles.cameraWrapper}>
                {cameraAvailable && CameraComponent ? (
                  <Pressable onPressIn={() => {
                    if (holdTimer.current) clearTimeout(holdTimer.current);
                    holdTimer.current = setTimeout(() => {
                      setFaceStatus('stable');
                      setSuccess(true);
                      setIsScanning(false);
                      Animated.sequence([
                        Animated.timing(pulseAnim, { toValue: 1.12, duration: 220, useNativeDriver: true }),
                        Animated.timing(pulseAnim, { toValue: 1.0, duration: 220, useNativeDriver: true }),
                      ]).start();
                      setTimeout(() => navigation.goBack(), 700);
                    }, holdThreshold);
                  }} onPressOut={() => {
                    if (holdTimer.current) { clearTimeout(holdTimer.current); holdTimer.current = null; }
                  }}>
                    <CameraComponent
                      ref={cameraRef}
                      style={styles.camera}
                      {...cameraProps}
                      key={cameraKey}
                    />
                  </Pressable>
                ) : (
                  <View style={[styles.camera, { backgroundColor: '#000' }]} />
                )}
                <Animated.View style={[styles.overlayIcon, success && styles.successBorder, { transform: [{ scale: pulseAnim }] }]}>
                </Animated.View>
                {}
                <View style={[styles.overlayCircle, faceStatus === 'stable' ? styles.overlayGreen : faceStatus === 'stabilizing' ? styles.overlayYellow : styles.overlayRed]} />
              </View>
              {}
            </>
          ) : (
            <View style={{ alignItems: 'center' }}>
              <View style={[styles.cameraWrapper, { justifyContent: 'center', alignItems: 'center' }]}>
                <Animated.View style={[styles.fingerprintCircle, success && styles.successBorder, { transform: [{ scale: pulseAnim }] }]}>
                  {/* eslint-disable-next-line react-hooks/static-components */}
                  {FaceIconComponent ? <FaceIconComponent width={72} height={72} /> : <FaceIcon width={72} height={72} />}
                </Animated.View>
              </View>
              <Text style={{ fontFamily: 'Roboto', fontSize: 12, color: '#666', marginTop: 10, textAlign: 'center' }}>
                La cámara no está disponible para vista previa en este runtime. Podés simular la detección o verificar permisos.
              </Text>
              <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
                <ActionButton variant="tertiary" text="Reintentar permisos" onPress={() => requestCameraPermission()} fullWidth={false} />
              </View>
            </View>
          )}
          <View style={styles.progressArea}>
            {success && (
              <View style={styles.progressBarBackground}><View style={[styles.progressBarFill, { width: `100%` }]} /></View>
            )}
            <Text style={styles.progressText}>{isScanning ? 'Escaneando...' : success ? 'Autenticado' : ''}</Text>
            {!cameraPermission && !success && (<Text style={styles.errorText}>Permisos de cámara denegados. Activá la cámara para usar la simulación.</Text>)}
          </View>
        </View>
        <View style={styles.buttonWrapper}>
          <ActionButton variant="primaryFull" text="ACCEDER" onPress={simulateScan} fullWidth={false} />
          <ActionButton variant="outline" text="CANCELAR" onPress={handleCancel} fullWidth={false} />
        </View>
      </View>
    </SafeAreaView>
  );
};
export default FaceEntry;
