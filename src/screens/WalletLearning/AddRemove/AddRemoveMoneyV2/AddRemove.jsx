import React, { useEffect, useMemo, useState } from 'react';
import SvgPiggyBank from '../../HomeScreen/SvgPiggyBank';
import { Alert, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import AddRemoveMoney from './AddRemoveMoney';
import SingleButton from '../../../../components/SingleButton';
import BottomActions from '../../../../components/BottomActions';
import { styles as commonStyles } from '../commonAddRemoveStyles';
import Card from '../../../../components/Card/Card';
import CardSection from '../../../../components/Card/CardSection';
import CardText from '../../../../components/Card/CardText';
import Amount from '../../../../components/Amount/Amount';
import SvgCash from '../../MyWallet/SvgCash';
import SvgBills from '../../MyWallet/SvgBills';
import SvgWallet from '../../HomeScreen/SvgWallet';
import { colors } from '../../../../theme';

export default function AddRemove({
  navigation,
  initialBills,
  initialCoins,
  initialTotal,
  actualTotal,
  setActualTotal,
  setActualBills,
  setActualCoins,
  onSave,
  hasUnsavedChanges,
  title,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'first', title: 'BILLETES' },
    { key: 'second', title: 'MONEDAS' },
  ]);

  const handleSave = async () => {
    setIsLoading(true);
    onSave();
  };

  const isWallet = title.indexOf('AHORROS') > -1 ? false : true;

  const handleDiscard = (action) => {
    setActualTotal(initialTotal);
    setActualBills(initialBills);
    setActualCoins(initialCoins);
    navigation.dispatch(action);
  };

  //Check for dirty changes before exiting
  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e) => {
      const onDiscardPress = () => {
        handleDiscard(e.data.action);
      };

      if (!isLoading && hasUnsavedChanges) {
        e.preventDefault();
        promptAlert(initialTotal, actualTotal, onDiscardPress);
      } else return;
    });
    return unsubscribe;
  }, [navigation, initialTotal, actualTotal, hasUnsavedChanges, isLoading]);

  const renderScene = useMemo(
    () =>
      SceneMap({
        first: () => <AddRemoveMoney money={initialBills} setActual={setActualBills} setTotal={setActualTotal} />,
        second: () => <AddRemoveMoney money={initialCoins} setActual={setActualCoins} setTotal={setActualTotal} />,
      }),
    [initialTotal],
  );

  const getTabBarIcon = useMemo(
    () =>
      SceneMap({
        first: () => <SvgCash style={commonStyles.tabIcon} />,
        second: () => <SvgBills style={commonStyles.tabIcon} />,
      }),
    [],
  );

  return (
    <SafeAreaView style={commonStyles.screen} edges={['bottom', 'left', 'right']}>
      <Card containerStyle={commonStyles.headerCard}>
        <CardSection>
          <View style={commonStyles.headerRow}>
            {isWallet ? <SvgWallet style={commonStyles.headerIcon} /> : <SvgPiggyBank style={commonStyles.headerIcon} />}
            <CardText>{title}</CardText>
          </View>
          <Amount testID="add-remove-actual-total" align="flex-end">{actualTotal}</Amount>
        </CardSection>
      </Card>
      <View style={commonStyles.tabsCard}>
        <TabView
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          renderTabBar={(props) => (
            <TabBar
              {...props}
              pressColor={colors.transparent}
              indicatorStyle={commonStyles.indicatorStyle}
              style={commonStyles.tabBar}
              renderIcon={getTabBarIcon}
              tabStyle={commonStyles.tabStyle}
              labelStyle={commonStyles.tabLabel}
              activeColor={colors.textSecondary}
              inactiveColor={colors.textSecondary}
            />
          )}
        />
      </View>
      <BottomActions>
        <SingleButton
          testID="add-remove-save-button"
          icon="money-bill-wave"
          sizeIcon={22}
          label="GUARDAR"
          isLoading={isLoading}
          disabled={!hasUnsavedChanges}
          onPress={handleSave}
          fullWidth
        />
      </BottomActions>
    </SafeAreaView>
  );
}

export const promptAlert = (total, actual, onPress) => {
  return Alert.alert(
    'Hay cambios sin guardar'.toUpperCase(),
    `¿Deseas descartarlos y volver a la pantalla de inicio?
     Saldo actual: ${total}
     Saldo sin guardar: ${actual}`.toUpperCase(),
    [
      { text: 'Quedarme aquí'.toUpperCase(), style: 'cancel', onPress: () => {} },
      { text: 'Descartar'.toUpperCase(), style: 'destructive', onPress },
    ],
  );
};
