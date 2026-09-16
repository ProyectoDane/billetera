import { applyWalletChanges } from '../../../dataAccess/Wallet';
import { applySavingChanges } from '../../../dataAccess/Savings';

export function calcularEntraSale(subMoney, addMoney, initialList, novedades) {
  let moneyLength = novedades.length;

  for (let i = 0; moneyLength > i; i++) {
    let initialValue = initialList[i].quantity;
    let actualValue = novedades[i].quantity;

    if (initialValue > actualValue) {
      subMoney.push({
        money_id: novedades[i].id,
        quantity: initialValue - actualValue,
      });
    }
    if (actualValue > initialValue) {
      addMoney.push({
        money_id: novedades[i].id,
        quantity: actualValue - initialValue,
      });
    }
  }
}

const collectChanges = (initialCoins, coins, initialBills, bills) => {
  const added = [];
  const removed = [];

  calcularEntraSale(removed, added, initialCoins, coins);
  calcularEntraSale(removed, added, initialBills, bills);

  return { added, removed };
};

export async function innerSaveAddRemove(
  userId,
  initialCoinsMoneyWallet,
  coins,
  initialBillsMoneyWallet,
  bills,
) {
  const changes = collectChanges(initialCoinsMoneyWallet, coins, initialBillsMoneyWallet, bills);
  await applyWalletChanges(userId, changes);
}

export async function innerSaveAddRemoveSavings(
  userId,
  initialCoinsMoneyWallet,
  coins,
  initialBillsMoneyWallet,
  bills,
) {
  const changes = collectChanges(initialCoinsMoneyWallet, coins, initialBillsMoneyWallet, bills);
  await applySavingChanges(userId, changes);
}

export function calcularEntraSaleManualPayment(
  subMoney,
  initialList,
  novedades,
) {
  let initial = initialList.filter((elem) => elem.quantity > 0);
  let moneyLength = novedades.length;

  for (let i = 0; moneyLength > i; i++) {
    let initialValue = initial[i].quantity;
    let actualValue = novedades[i].quantity;

    if (initialValue > actualValue) {
      subMoney.push({
        money_id: novedades[i].id,
        quantity: initialValue - actualValue,
      });
    }
  }
}

export function calcularEntraSaleManualPaymentV2(
  subMoney,
  initial,
  novedades,
) {
  for (let i = 0; novedades.length > i; i++) {
    let initialValue = initial[i].quantity;
    let actualValue = novedades[i].quantity;

    if (initialValue > actualValue) {
      subMoney.push({
        money_id: novedades[i].id,
        quantity: initialValue - actualValue,
      });
    }
  }
}

const collectSpent = (initialCoins, coins, initialBills, bills) => {
  const removed = [];

  calcularEntraSaleManualPaymentV2(removed, initialCoins, coins);
  calcularEntraSaleManualPaymentV2(removed, initialBills, bills);

  return { removed };
};

export async function innerSaveManualPayment(
  userId,
  initialCoinsMoneyWallet,
  coins,
  initialBillsMoneyWallet,
  bills,
) {
  const changes = collectSpent(initialCoinsMoneyWallet, coins, initialBillsMoneyWallet, bills);
  await applyWalletChanges(userId, changes);
}

export async function innerSaveManualPaymentSavings(
  userId,
  initialCoinsMoneySavings,
  coins,
  initialBillsMoneySavings,
  bills,
) {
  const changes = collectSpent(initialCoinsMoneySavings, coins, initialBillsMoneySavings, bills);
  await applySavingChanges(userId, changes);
}
