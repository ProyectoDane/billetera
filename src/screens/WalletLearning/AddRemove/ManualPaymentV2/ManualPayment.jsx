import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { formatNum } from '../../../../utils/functions/formatNum';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import AddRemoveMoney from '../AddRemoveMoneyV2/AddRemoveMoney';
import { styles as commonStyles } from '../commonAddRemoveStyles';
import { default as cardStyles } from '../../../../components/Card/styles';
import { styles as itemWishStyles } from '../../MyWishes/components/ItemWish/styles';
import { bottomButtonContainer } from '../../../../constants/styles';
import SingleButton from '../../../../components/SingleButton';
import { View, useWindowDimensions } from 'react-native';
import Text from '../../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import SvgCash from '../../MyWallet/SvgCash';
import SvgBills from '../../MyWallet/SvgBills';
import { colors, shadows } from '../../../../theme';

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

  const svgTabicon = { width: 30, aspectRatio: 1 / 1, marginRight: 0 };

  const getTabBarIcon = useMemo(
    () =>
      SceneMap({
        first: () => <SvgCash style={svgTabicon} />,
        second: () => <SvgBills style={svgTabicon} />,
      }),
    [],
  );

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <View
        style={{
          ...cardStyles.card,
          margin: 10,
          width: 'auto',
          minHeight: 60,
          paddingVertical: 10,
          ...shadows.sm,
        }}
      >
        <View style={{ ...itemWishStyles.itemTextRow, flex: undefined, flexGrow: 0, flexBasis: 'auto' }}>
          <Text style={{ ...itemWishStyles.itemLabel }}>TOTAL</Text>
          <Text style={{ ...itemWishStyles.valueItem }}>{formatNum(totalFreeze)}</Text>
        </View>
        {totalPayment > 0 ? (
          <View style={{ ...itemWishStyles.itemTextRow, flex: undefined, flexGrow: 0, flexBasis: 'auto' }}>
            <Text style={{ ...itemWishStyles.itemLabel }}>TE FALTA PAGAR</Text>
            <Text style={{ ...itemWishStyles.valueItem }}>{formatNum(totalPayment)}</Text>
          </View>
        ) : totalPayment === 0 ? (
          <View style={{ ...itemWishStyles.itemTextRow, flex: undefined, flexGrow: 0, flexBasis: 'auto' }}>
            <Text style={{ ...itemWishStyles.itemLabel }}>PAGASTE JUSTO</Text>
          </View>
        ) : (
          <View style={{ ...itemWishStyles.itemTextRow, flex: undefined, flexGrow: 0, flexBasis: 'auto' }}>
            <Text style={{ ...itemWishStyles.itemLabel }}>TU VUELTO ES </Text>
            <Text style={{ ...itemWishStyles.valueItem, ...itemWishStyles.valueItemSpecial }}>
              {formatNum(Math.abs(totalPayment))}
            </Text>
          </View>
        )}
      </View>
      <View style={{ ...cardStyles.card, ...shadows.sm, flex: 15, margin: 10, width: 'auto', flexGrow: 1 }}>
        <TabView
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{ width: layout.width }}
          renderTabBar={(props) => (
            <TabBar
              {...props}
              indicatorStyle={commonStyles.indicatorStyle}
              style={{ backgroundColor: colors.white }}
              renderIcon={getTabBarIcon}
              tabStyle={commonStyles.tabStyle}
              labelStyle={commonStyles.tabLabel}
              activeColor={colors.textSecondary}
              inactiveColor={colors.textSecondary}
            />
          )}
        />
      </View>
      <View style={{ ...bottomButtonContainer, flexBasis: 130, paddingBottom: 40, paddingTop: 15 }}>
        <SingleButton
          icon="money-bill-wave"
          sizeIcon={22}
          label="CONFIRMAR"
          isLoading={isLoading}
          disabled={isLoading || totalPayment > 0}
          onPress={handleSave}
          style={{
            width: '100%',
            marginBottom: 10,
            backgroundColor: totalPayment > 0 ? colors.disabled : colors.primary,
          }}
        />
        <SingleButton
          style={{
            width: '100%',
            backgroundColor: colors.white,
            borderWidth: 2,
            borderColor: colors.primary,
            color: colors.primary,
          }}
          label="VOLVER"
          onPress={() => navigation.goBack()}
        />
      </View>
    </SafeAreaView>
  );
}
