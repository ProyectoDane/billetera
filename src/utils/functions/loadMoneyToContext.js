import { getBills, getCoins } from '../../dataAccess/Money';
import { getDineroWallet } from '../../dataAccess/Wallet';
import { getDineroSaving } from '../../dataAccess/Savings';

const sumHoldings = (holdings) =>
  holdings.reduce((total, { amount, quantity }) => total + amount * quantity, 0);

const mergeQuantities = (denominations, holdings) => {
  const quantityByMoneyId = new Map(holdings.map(({ moneyId, quantity }) => [moneyId, quantity]));

  return denominations.map((denomination) => ({
    ...denomination,
    quantity: denomination.quantity + (quantityByMoneyId.get(denomination.id) ?? 0),
  }));
};

async function getMoney(userId) {
  const [bills, coins, wallet, savings] = await Promise.all([
    getBills(),
    getCoins(),
    getDineroWallet(userId),
    getDineroSaving(userId),
  ]);

  const moneyWallet = wallet ?? [];
  const moneySavings = savings ?? [];

  return {
    totalBilletesWallet: mergeQuantities(bills, moneyWallet),
    totalCoinsWallet: mergeQuantities(coins, moneyWallet),
    totalBilletesSavings: mergeQuantities(bills, moneySavings),
    totalCoinsSavings: mergeQuantities(coins, moneySavings),
    totalWallet: sumHoldings(moneyWallet),
    totalSavings: sumHoldings(moneySavings),
  };
}

export default getMoney;
