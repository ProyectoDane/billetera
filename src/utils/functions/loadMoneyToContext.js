import { getBills, getCoins } from '../../dataAccess/Money';
import { HOLDINGS, holdingsAccess } from '../../dataAccess/holdings';
import { sumHoldings } from './diffHoldings';

const mergeQuantities = (denominations, holdings) => {
  const quantityByMoneyId = new Map(holdings.map(({ moneyId, quantity }) => [moneyId, quantity]));

  return denominations.map((denomination) => ({
    ...denomination,
    quantity: denomination.quantity + (quantityByMoneyId.get(denomination.id) ?? 0),
  }));
};

const toSnapshot = (bills, coins, holdings = []) => ({
  bills: mergeQuantities(bills, holdings),
  coins: mergeQuantities(coins, holdings),
  total: sumHoldings(holdings),
});

async function getMoney(userId) {
  const [bills, coins, wallet, savings] = await Promise.all([
    getBills(),
    getCoins(),
    holdingsAccess[HOLDINGS.WALLET].getDinero(userId),
    holdingsAccess[HOLDINGS.SAVINGS].getDinero(userId),
  ]);

  return {
    wallet: toSnapshot(bills, coins, wallet ?? []),
    savings: toSnapshot(bills, coins, savings ?? []),
  };
}

export default getMoney;
