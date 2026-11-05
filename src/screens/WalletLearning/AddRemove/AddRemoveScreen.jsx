import React, { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import SingleButton from '../../../components/SingleButton';
import BottomActions from '../../../components/BottomActions';
import Card from '../../../components/Card/Card';
import CardSection from '../../../components/Card/CardSection';
import CardText from '../../../components/Card/CardText';
import Amount from '../../../components/Amount/Amount';
import HoldingsTabs from './components/HoldingsTabs';
import SvgWallet from '../HomeScreen/SvgWallet';
import SvgPiggyBank from '../HomeScreen/SvgPiggyBank';

import { useHoldingsDraft } from './hooks/useHoldingsDraft';
import { useMoneyActions, useUser } from '../../../context/MoneyContext';
import { HOLDINGS, holdingsAccess } from '../../../dataAccess/holdings';
import { diffHoldings, sumHoldings } from '../../../utils/functions/diffHoldings';
import { alertNotification } from '../../../utils/functions/alertNotification';
import { SCREEN_NAME } from '../../../constants';
import { styles } from './styles';

const TITLES = {
  [HOLDINGS.WALLET]: 'MI BILLETERA',
  [HOLDINGS.SAVINGS]: 'MIS AHORROS',
};

export const promptDiscard = (total, draftTotal, onDiscard) =>
  Alert.alert(
    'HAY CAMBIOS SIN GUARDAR',
    `¿DESEAS DESCARTARLOS Y VOLVER A LA PANTALLA DE INICIO?
SALDO ACTUAL: ${total}
SALDO SIN GUARDAR: ${draftTotal}`,
    [
      { text: 'QUEDARME AQUÍ', style: 'cancel' },
      { text: 'DESCARTAR', style: 'destructive', onPress: onDiscard },
    ],
  );

const AddRemoveScreen = ({ navigation, route }) => {
  const kind = route.params?.kind ?? HOLDINGS.WALLET;
  const { snapshot, draft, dirty, change } = useHoldingsDraft(kind);
  const { currentUser } = useUser();
  const { waitRefresh } = useMoneyActions();
  const [isLoading, setIsLoading] = useState(false);

  const draftTotal = sumHoldings(draft.bills) + sumHoldings(draft.coins);

  useEffect(() => {
    if (!dirty || isLoading) return undefined;
    return navigation.addListener('beforeRemove', (e) => {
      e.preventDefault();
      promptDiscard(snapshot.total, draftTotal, () => navigation.dispatch(e.data.action));
    });
  }, [navigation, dirty, isLoading, snapshot.total, draftTotal]);

  useEffect(() => {
    navigation.setOptions({ gestureEnabled: !dirty || isLoading });
  }, [navigation, dirty, isLoading]);

  const handleSave = async () => {
    setIsLoading(true);
    const changes = diffHoldings([...snapshot.bills, ...snapshot.coins], [...draft.bills, ...draft.coins]);
    await holdingsAccess[kind].applyChanges(currentUser.id, changes);
    await waitRefresh();
    alertNotification('SE ACTUALIZO EL DINERO CORRECTAMENTE!', 'success');
    navigation.popTo(SCREEN_NAME.WALLET_LEARNING_HOME);
  };

  const Icon = kind === HOLDINGS.WALLET ? SvgWallet : SvgPiggyBank;

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <Card containerStyle={styles.headerCard}>
        <CardSection>
          <View style={styles.headerRow}>
            <Icon style={styles.headerIcon} />
            <CardText>{TITLES[kind]}</CardText>
          </View>
          <Amount testID="add-remove-actual-total" align="flex-end">{draftTotal}</Amount>
        </CardSection>
      </Card>
      <HoldingsTabs draft={draft} initial={snapshot} mode="edit" onChange={change} />
      <BottomActions>
        <SingleButton
          testID="add-remove-save-button"
          icon="money-bill-wave"
          sizeIcon={22}
          label="GUARDAR"
          isLoading={isLoading}
          disabled={!dirty || isLoading}
          onPress={handleSave}
          fullWidth
        />
      </BottomActions>
    </SafeAreaView>
  );
};

export default AddRemoveScreen;
