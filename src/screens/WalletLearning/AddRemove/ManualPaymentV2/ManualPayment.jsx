import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { formatNum } from '../../../../utils/functions/formatNum';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import AddRemoveMoney from '../AddRemoveMoneyV2/AddRemoveMoney';
import { styles as commonStyles } from '../commonAddRemoveStyles';
import BottomActions from '../../../../components/BottomActions';
import SingleButton from '../../../../components/SingleButton';
import { View, useWindowDimensions } from 'react-native';
import Text from '../../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import SvgCash from '../../MyWallet/SvgCash';
import SvgBills from '../../MyWallet/SvgBills';
import { colors } from '../../../../theme';

export default function ManualPayment({
  navigation,
  initialTotal,
  initialBills,
  initialCoins,
  setActualTotal,
  setActualBills,
  setActualCoins,
  totalPayment,
  setTotalPayment,
  onSave,
}) {
  const layout = useWindowDimensions();
  const [isLoading, setIsLoading] = useState(false);
  const [totalFreeze] = useState(() => totalPayment);
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'first', title: 'BILLETES' },
    { key: 'second', title: 'MONEDAS' },
  ]);

  const handleSave = async () => {
    setIsLoading(true);
    onSave();
  };

  const handleDiscard = useCallback(
    (action) => {
      setTotalPayment(0);
      setActualTotal(initialTotal);
      setActualBills(initialBills);
      setActualCoins(initialCoins);
      navigation.dispatch(action);
    },
    [initialTotal, initialBills, initialCoins],
  );

  const setTotal = useCallback((cb) => {
    setTotalPayment(cb);
    setActualTotal(cb);
  }, []);

  //Check for dirty changes before exiting
  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e) => {
      if (!isLoading) handleDiscard(e.data.action);
    });
    return unsubscribe;
  }, [navigation, isLoading]);

  const renderScene = useMemo(
    () =>
      SceneMap({
        first: () => <AddRemoveMoney money={initialBills} setActual={setActualBills} setTotal={setTotal} isPayment />,
        second: () => <AddRemoveMoney money={initialCoins} setActual={setActualCoins} setTotal={setTotal} isPayment kind={'coins'} />,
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
      <View style={commonStyles.summaryCard}>
        <View style={commonStyles.summaryRow}>
          <Text style={commonStyles.summaryLabel}>TOTAL</Text>
          <Text style={commonStyles.summaryValue}>{formatNum(totalFreeze)}</Text>
        </View>
        {totalPayment > 0 ? (
          <View style={commonStyles.summaryRow}>
            <Text style={commonStyles.summaryLabel}>TE FALTA PAGAR</Text>
            <Text style={commonStyles.summaryValue}>{formatNum(totalPayment)}</Text>
          </View>
        ) : totalPayment === 0 ? (
          <View style={commonStyles.summaryRow}>
            <Text style={commonStyles.summaryLabel}>PAGASTE JUSTO</Text>
          </View>
        ) : (
          <View style={commonStyles.summaryRow}>
            <Text style={commonStyles.summaryLabel}>TU VUELTO ES </Text>
            <Text style={[commonStyles.summaryValue, commonStyles.summaryValueSpecial]}>
              {formatNum(Math.abs(totalPayment))}
            </Text>
          </View>
        )}
      </View>
      <View style={commonStyles.tabsCard}>
        <TabView
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{ width: layout.width }}
          renderTabBar={(props) => (
            <TabBar
              {...props}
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
          icon="money-bill-wave"
          sizeIcon={22}
          label="CONFIRMAR"
          isLoading={isLoading}
          disabled={isLoading || totalPayment > 0}
          onPress={handleSave}
          fullWidth
        />
        <SingleButton variant="outline" label="VOLVER" onPress={() => navigation.goBack()} fullWidth />
      </BottomActions>
    </SafeAreaView>
  );
}
