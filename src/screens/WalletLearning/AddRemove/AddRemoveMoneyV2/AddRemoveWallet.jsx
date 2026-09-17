import React from 'react';
import { innerSaveAddRemove } from '../utils';
import { calculateChanges } from '../../../../utils/functions/calculateChanges';
import { alertNotification } from '../../../../utils/functions/alertNotification';
import { SCREEN_NAME } from '../../../../constants';

import AddRemove from './AddRemove';
import { useWalletMoney, useUser, useMoneyActions } from '../../../../context/MoneyContext';

export default function AddRemoveWallet({ navigation }) {
  const { actualBillsMoneyWallet: actualBills, setActualBillsMoneyWallet: setActualBills, actualCoinsMoneyWallet: actualCoins, setActualCoinsMoneyWallet: setActualCoins, totalMoneyWallet: initialTotal, actualMoneyWallet: actualTotal, setActualMoneyWallet: setActualTotal, initialBillsMoneyWallet: initialBills, initialCoinsMoneyWallet: initialCoins } = useWalletMoney();
  const { currentUser } = useUser();
  const { waitRefresh } = useMoneyActions();

  const hasUnsavedChanges = calculateChanges(initialBills, initialCoins, actualBills, actualCoins);

  const handleSave = async () => {
    await innerSaveAddRemove(currentUser.id, initialCoins, actualCoins, initialBills, actualBills);
    await waitRefresh();
    alertNotification('SE ACTUALIZO EL DINERO CORRECTAMENTE!', 'success');
    navigation.navigate(SCREEN_NAME.HOME);
  };

  return (
    <AddRemove
      navigation={navigation}
      initialBills={initialBills}
      initialCoins={initialCoins}
      actualTotal={actualTotal}
      initialTotal={initialTotal}
      setActualTotal={setActualTotal}
      setActualBills={setActualBills}
      setActualCoins={setActualCoins}
      onSave={handleSave}
      hasUnsavedChanges={hasUnsavedChanges}
      title={'MI BILLETERA'}
    />
  );
}
