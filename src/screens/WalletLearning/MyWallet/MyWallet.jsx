import React from 'react';

import HoldingsScreen from './HoldingsScreen';
import SvgWallet from '../HomeScreen/SvgWallet';
import { useWalletMoney } from '../../../context/MoneyContext';

export default function MyWallet() {
  const { total, bills, coins } = useWalletMoney();
  return <HoldingsScreen total={total} allBills={bills} allCoins={coins} Icon={SvgWallet} label="En billetera" />;
}
