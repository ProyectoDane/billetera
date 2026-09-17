import React from 'react';
import { innerSaveAddRemoveSavings } from '../utils';
import { calculateChanges } from '../../../../utils/functions/calculateChanges';
import { alertNotification } from '../../../../utils/functions/alertNotification';
import { SCREEN_NAME } from '../../../../constants';

import AddRemove from './AddRemove';
import { useSavingsMoney, useUser, useMoneyActions } from '../../../../context/MoneyContext';

export default function AddRemoveSavings({ navigation }) {
  const { actualBillsSavings: actualBills, setActualBillsSavings: setActualBills, actualCoinsSavings: actualCoins, setActualCoinsSavings: setActualCoins, totalMoneySavings: initialTotal, actualMoneySavings: actualTotal, setActualMoneySavings: setActualTotal, initialBillsMoneySavings: initialBills, initialCoinsMoneySavings: initialCoins } = useSavingsMoney();
  const { currentUser } = useUser();
  const { waitRefresh } = useMoneyActions();

  const hasUnsavedChanges = calculateChanges(initialBills, initialCoins, actualBills, actualCoins);

  const handleSave = async () => {
    await innerSaveAddRemoveSavings(currentUser.id, initialCoins, actualCoins, initialBills, actualBills);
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
      title={'MIS AHORROS'}
    />
  );
}
