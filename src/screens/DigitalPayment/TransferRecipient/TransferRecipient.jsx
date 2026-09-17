import React from 'react';
import { View, ScrollView, StatusBar } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, layout } from '../../../theme';

/**
 * Paso 2 del flujo de transferencia: muestra los datos del destinatario
 * resueltos a partir del CBU/ALIAS ingresado (o los valores por defecto /
 * configurados en PaymentSimulationSettings).
 *
 * route.params = { cbuOrAlias, recipientCBU, recipientName, recipientCUIT,
 *                   originAccountNumber, settings }
 */
const TransferRecipient = ({ navigation, route }) => {
  const {
    recipientCBU,
    recipientName,
    recipientCUIT,
    originAccountNumber,
    settings,
  } = route?.params || {};

  const handleContinue = () => {
    navigation.navigate(SCREEN_NAME.TRANSFER_AMOUNT, {
      recipientCBU,
      recipientName,
      recipientCUIT,
      originAccountNumber,
      settings,
    });
  };

  return (
    <SafeAreaView style={layout.fillMuted} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="TRANSFERIR DINERO" showBackButton onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.rowLabel}>NOMBRE</Text>
          <Text style={styles.rowValue}>{recipientName}</Text>

          <Text style={styles.rowLabel}>CBU</Text>
          <Text style={styles.rowValue}>{recipientCBU}</Text>

          <Text style={styles.rowLabel}>ENTIDAD</Text>
          <Text style={styles.rowValue}>Banco de la Nación Argentina</Text>

          <View style={styles.divider} />

          <Text style={styles.rowLabel}>CUIT</Text>
          <Text style={styles.rowValue}>{recipientCUIT}</Text>
        </View>

        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text="SIGUIENTE"
            testID="transfer-recipient-next-button"
            onPress={handleContinue}
            fullWidth={true}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TransferRecipient;
