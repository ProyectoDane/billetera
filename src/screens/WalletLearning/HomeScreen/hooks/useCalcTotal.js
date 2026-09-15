import { mySavings, wallet } from '../../../../mockData/wallet';

const useCalcTotal = () => {
  const amountWallet = wallet
    .map((item) => item.value * item.quantity)
    .reduce((a, b) => a + b, 0);
  const amountSavings = mySavings
    .map((item) => item.value * item.quantity)
    .reduce((a, b) => a + b, 0);

  return { amountWallet, amountSavings };
};

export default useCalcTotal;
