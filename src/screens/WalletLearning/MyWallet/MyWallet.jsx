import React from 'react';

import HoldingsScreen from './HoldingsScreen';
import SvgWallet from '../HomeScreen/SvgWallet';
import { useWalletMoney } from '../../../context/MoneyContext';

export default function MyWallet() {
  const { totalMoneyWallet, initialBillsMoneyWallet, initialCoinsMoneyWallet } = useWalletMoney();
  return (
    <HoldingsScreen
      total={totalMoneyWallet}
      allBills={initialBillsMoneyWallet}
      allCoins={initialCoinsMoneyWallet}
      Icon={SvgWallet}
      label="En billetera"
    />
  );
}
