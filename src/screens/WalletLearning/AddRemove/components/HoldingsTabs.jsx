import React, { useMemo, useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';

import MoneyList from './MoneyList';
import SvgCash from '../../MyWallet/SvgCash';
import SvgBills from '../../MyWallet/SvgBills';
import { colors } from '../../../../theme';
import { styles } from '../styles';

const ROUTES = [
  { key: 'bills', title: 'BILLETES' },
  { key: 'coins', title: 'MONEDAS' },
];

const TAB_ICONS = {
  bills: () => <SvgCash style={styles.tabIcon} />,
  coins: () => <SvgBills style={styles.tabIcon} />,
};

const renderIcon = ({ route }) => TAB_ICONS[route.key]();

const HoldingsTabs = ({ draft, initial, mode, onChange }) => {
  const layout = useWindowDimensions();
  const [index, setIndex] = useState(0);

  const renderScene = useMemo(
    () =>
      SceneMap({
        bills: () => <MoneyList items={draft.bills} initial={initial.bills} mode={mode} kind="bills" onChange={onChange('bills')} />,
        coins: () => <MoneyList items={draft.coins} initial={initial.coins} mode={mode} kind="coins" onChange={onChange('coins')} />,
      }),
    [draft, initial, mode, onChange],
  );

  return (
    <View style={styles.tabsCard}>
      <TabView
        navigationState={{ index, routes: ROUTES }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width: layout.width }}
        renderTabBar={(props) => (
          <TabBar
            {...props}
            pressColor={colors.transparent}
            indicatorStyle={styles.indicatorStyle}
            style={styles.tabBar}
            renderIcon={renderIcon}
            tabStyle={styles.tabStyle}
            labelStyle={styles.tabLabel}
            activeColor={colors.textSecondary}
            inactiveColor={colors.textSecondary}
          />
        )}
      />
    </View>
  );
};

export default HoldingsTabs;
