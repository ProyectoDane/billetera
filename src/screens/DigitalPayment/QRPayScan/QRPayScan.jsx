import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, StatusBar } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import QRIcon from '../../../../assets/v2-raw/qr-code.svg';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, layout } from '../../../theme';

/**
 * Paso 1 del flujo de práctica "Pagar con QR": escanear.
 *
 * Cualquier código QR detectado se considera válido (no se valida su
 * contenido). Si la cámara no está disponible o el permiso fue denegado, se
 * ofrece un botón para simular el escaneo y continuar igual.
 *
 * route.params = { flowType: 'fixed' | 'manual' }
 */
const QRPayScan = ({ navigation, route }) => {
  const { flowType } = route?.params || {};
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const scannedRef = useRef(false);

  const goToMerchant = useCallback(() => {
    if (scannedRef.current) return;
    scannedRef.current = true;
    setScanned(true);
    navigation.navigate(SCREEN_NAME.QR_PAY_MERCHANT, { flowType });
  }, [flowType, navigation]);

  const handleBarcodeScanned = useCallback(() => {
    goToMerchant();
  }, [goToMerchant]);

  const cameraGranted = permission?.granted;
  const cameraUndetermined = !permission || (!permission.granted && permission.canAskAgain);
  const requestedRef = useRef(false);

  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain && !requestedRef.current) {
      requestedRef.current = true;
      requestPermission();
    }
  }, [permission, requestPermission]);

  return (
    <SafeAreaView style={layout.fillSurface} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="PAGAR CON QR" showBackButton onBackPress={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.title}>APUNTÁ TU CÁMARA AL CÓDIGO QR</Text>
        <Text style={styles.subtitle}>
          Cualquier código QR del comercio sirve para esta práctica.
        </Text>

        {cameraGranted ? (
          <View style={styles.cameraWrapper}>
            <CameraView
              style={styles.camera}
              facing="back"
              barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
              onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
            />
            <View style={styles.scanFrame} />
          </View>
        ) : (
          <View style={styles.fallbackWrapper}>
            <QRIcon width={64} height={64} />
            <Text style={styles.fallbackText}>
              {cameraUndetermined
                ? 'Necesitamos permiso de cámara para escanear el código QR.'
                : 'La cámara no está disponible en este dispositivo. Podés simular el escaneo para seguir practicando.'}
            </Text>
            {cameraUndetermined && (
              <ActionButton
                variant="outline"
                text="ACTIVAR CÁMARA"
                onPress={requestPermission}
                fullWidth={false}
              />
            )}
          </View>
        )}

        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text="SIMULAR ESCANEO"
            onPress={goToMerchant}
            fullWidth={true}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default QRPayScan;
