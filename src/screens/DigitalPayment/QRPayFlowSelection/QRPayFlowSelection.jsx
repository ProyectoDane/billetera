import React from 'react';
import { View, ScrollView, Pressable, Alert } from 'react-native';
import Text from '../../../components/Text';
import QRIcon from '../../../../assets/v2-raw/qr-code.svg';
import ChevronRight from '../../../../assets/v2-raw/chevron-right-blue.svg';
import TipMessage from '../../../components/TipMessage';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors } from '../../../theme';
import DigitalScreen from '../../../components/DigitalScreen';

/**
 * Pantalla para elegir el sub-flujo de práctica de "Pagar con QR".
 *
 * - "SALDO YA CARGADO": el comercio ya tiene un monto propio (random).
 * - "INGRESAR MONTO": el usuario escribe el monto a pagar.
 *
 * Primera pantalla del flujo QR: desde acá también se accede a la
 * configuración de simulación (`PaymentSimulationSettings`), compartida con
 * el flujo de Transferencia.
 */
const QRPayFlowSelection = ({ navigation }) => {
  const handleSelect = (flowType) => {
    navigation.navigate(SCREEN_NAME.QR_PAY_SCAN, { flowType });
  };

  const handleMenuPress = () => {
    Alert.alert('Opciones de la simulación', undefined, [
      {
        text: 'Configurar simulación',
        onPress: () => navigation.navigate(SCREEN_NAME.PAYMENT_SIMULATION_SETTINGS),
      },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  return (
    <DigitalScreen title="PAGAR CON QR" onMenuPress={handleMenuPress}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>ELEGÍ CÓMO QUERÉS PRACTICAR</Text>
        <View style={styles.optionsContainer}>
          <Pressable
            android_ripple={{ color: colors.brandTint, borderless: false, foreground: true }}
            onPress={() => handleSelect('fixed')}
            style={({ pressed }) => [styles.optionCard, pressed && styles.optionCardPressed]}
          >
            <View style={styles.option}>
              <QRIcon width={40} height={40} />
              <View style={styles.optionTextWrapper}>
                <Text style={styles.optionTitle}>SALDO YA CARGADO</Text>
                <Text style={styles.optionSubtitle}>
                  El comercio ya tiene el monto a cobrar.
                </Text>
              </View>
              <ChevronRight width={20} height={20} />
            </View>
          </Pressable>

          <Pressable
            android_ripple={{ color: colors.brandTint, borderless: false, foreground: true }}
            onPress={() => handleSelect('manual')}
            style={({ pressed }) => [styles.optionCard, pressed && styles.optionCardPressed]}
          >
            <View style={styles.option}>
              <QRIcon width={40} height={40} />
              <View style={styles.optionTextWrapper}>
                <Text style={styles.optionTitle}>INGRESAR MONTO</Text>
                <Text style={styles.optionSubtitle}>
                  Vos escribís el monto que vas a pagar.
                </Text>
              </View>
              <ChevronRight width={20} height={20} />
            </View>
          </Pressable>
        </View>
        <TipMessage
          title="¿NECESITAS AYUDA?"
          message="ESTE ES UN PAGO DE PRÁCTICA: NO SE VA A DESCONTAR DINERO DE TU BILLETERA."
          compact
        />
      </ScrollView>
    </DigitalScreen>
  );
};

export default QRPayFlowSelection;
