import React from 'react';

import HoldingsScreen from '../MyWallet/HoldingsScreen';
import SvgPiggyBank from '../HomeScreen/SvgPiggyBank';
import { useSavingsMoney } from '../../../context/MoneyContext';

export default function MySavings() {
  const { total, bills, coins } = useSavingsMoney();
  return <HoldingsScreen total={total} allBills={bills} allCoins={coins} Icon={SvgPiggyBank} label="En ahorros" />;
}
