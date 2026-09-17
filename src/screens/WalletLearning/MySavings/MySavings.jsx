import React from 'react';

import HoldingsScreen from '../MyWallet/HoldingsScreen';
import SvgPiggyBank from '../HomeScreen/SvgPiggyBank';
import { useSavingsMoney } from '../../../context/MoneyContext';

export default function MySavings() {
  const { totalMoneySavings, initialBillsMoneySavings, initialCoinsMoneySavings } = useSavingsMoney();
  return (
    <HoldingsScreen
      total={totalMoneySavings}
      allBills={initialBillsMoneySavings}
      allCoins={initialCoinsMoneySavings}
      Icon={SvgPiggyBank}
      label="En ahorros"
    />
  );
}
