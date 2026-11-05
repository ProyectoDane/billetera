import React, { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Text from '../../../components/Text';
import SingleButton from '../../../components/SingleButton';
import BottomActions from '../../../components/BottomActions';
import HoldingsTabs from './components/HoldingsTabs';

import { useHoldingsDraft } from './hooks/useHoldingsDraft';
import { useMoneyActions, useUser } from '../../../context/MoneyContext';
import { HOLDINGS, holdingsAccess } from '../../../dataAccess/holdings';
import { diffHoldings, sumHoldings } from '../../../utils/functions/diffHoldings';
import { formatNum } from '../../../utils/functions/formatNum';
import { alertNotification } from '../../../utils/functions/alertNotification';
import { SCREEN_NAME } from '../../../constants';
import { styles } from './styles';

const PaymentStatus = ({ remaining }) => {
  if (remaining > 0) {
    return (
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>TE FALTA PAGAR</Text>
        <Text style={styles.summaryValue}>{formatNum(remaining)}</Text>
      </View>
    );
  }
  if (remaining === 0) {
    return (
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>PAGASTE JUSTO</Text>
      </View>
    );
  }
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryLabel}>TU VUELTO ES </Text>
      <Text style={[styles.summaryValue, styles.summaryValueSpecial]}>{formatNum(-remaining)}</Text>
    </View>
  );
};

const ManualPaymentScreen = ({ navigation, route }) => {
  const { kind = HOLDINGS.WALLET, amount = 0 } = route.params ?? {};
  const { snapshot, draft, change } = useHoldingsDraft(kind);
  const { currentUser } = useUser();
  const { waitRefresh } = useMoneyActions();
  const [isLoading, setIsLoading] = useState(false);

  const paid = snapshot.total - sumHoldings(draft.bills) - sumHoldings(draft.coins);
  const remaining = amount - paid;

  const handleSave = async () => {
    setIsLoading(true);
    const { removed } = diffHoldings([...snapshot.bills, ...snapshot.coins], [...draft.bills, ...draft.coins]);
    await holdingsAccess[kind].applyChanges(currentUser.id, { removed });
    await waitRefresh();
    if (remaining === 0) {
      alertNotification('SE REALIZO EL PAGO CORRECTAMENTE!', 'success');
    } else {
      alertNotification(`ACORDATE DE CARGAR TU VUELTO DE ${formatNum(-remaining)} EN LA BILLETERA !`, 'info');
    }
    navigation.popTo(SCREEN_NAME.WALLET_LEARNING_HOME);
  };

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>TOTAL</Text>
          <Text style={styles.summaryValue}>{formatNum(amount)}</Text>
        </View>
        <PaymentStatus remaining={remaining} />
      </View>
      <HoldingsTabs draft={draft} initial={snapshot} mode="pay" onChange={change} />
      <BottomActions>
        <SingleButton
          icon="money-bill-wave"
          sizeIcon={22}
          label="CONFIRMAR"
          isLoading={isLoading}
          disabled={isLoading || remaining > 0}
          onPress={handleSave}
          fullWidth
        />
        <SingleButton variant="outline" label="VOLVER" onPress={() => navigation.goBack()} fullWidth />
      </BottomActions>
    </SafeAreaView>
  );
};

export default ManualPaymentScreen;
