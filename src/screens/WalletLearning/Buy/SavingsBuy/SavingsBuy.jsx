import React, {useContext} from 'react';
import {useNavigation} from 'expo-router/react-navigation';

import {ManualPaymentContext} from '../../AddRemove/ManualPaymentContext';
import {AddRemoveContext} from '../../AddRemove/AddRemoveContext';
import {applySavingChanges, getDineroSaving} from '../../../../dataAccess/Savings';
import {SCREEN_NAME} from '../../../../constants';
import BuyBaseScreen from '../BuyBaseScreen/BuyBaseScreen';

const SavingsBuy = () => {
  const navigation = useNavigation();

  const {
    setTotalMoneySavings,
    totalMoneySavings,
    setActualMoneySavings,
    setInitialCoinsMoneySavings,
    setInitialBillsMoneySavings,
    initialCoinsMoneySavings,
    initialBillsMoneySavings,
  } = useContext(AddRemoveContext);

  const {setTotalPaymentSavings} = useContext(ManualPaymentContext);

  const handleManualPay = (amount) => {
    setTotalPaymentSavings(amount);
    navigation.navigate(SCREEN_NAME.SAVINGS_MANUAL_PAYMENT);
  };

  return (
    <BuyBaseScreen
      setActualTotal={setActualMoneySavings}
      setInitialTotal={setTotalMoneySavings}
      initialTotal={totalMoneySavings}
      setInitialCoins={setInitialCoinsMoneySavings}
      setInitialBills={setInitialBillsMoneySavings}
      initialCoins={initialCoinsMoneySavings}
      initialBills={initialBillsMoneySavings}
      getDinero={getDineroSaving}
      applyChanges={applySavingChanges}
      handleManualPay={handleManualPay}
    />
  );
};

export default SavingsBuy;
