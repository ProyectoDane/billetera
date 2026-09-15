import { getBills, getCoins } from '../../dataAccess/Money';
import { getDineroWallet } from '../../dataAccess/Wallet';
import { getDineroSaving } from '../../dataAccess/Savings';
import {getUser} from '../../dataAccess/User';

async function getTotal(userId) {
  let totalWallet = 0;
  let moneyWallet = await getDineroWallet(userId);

  for (let property of moneyWallet) {
    const { amount, quantity } = property;
    totalWallet = totalWallet + amount * quantity;
  }

  return {
    moneyWallet,
    totalWallet
  };

}

async function getTotalSavings(userId) {
  let totalSavings = 0;
  let moneySavings = await getDineroSaving(userId);

  for (let property of moneySavings) {
    const { amount, quantity } = property;
    totalSavings = totalSavings + amount * quantity;
  }

  return {
    moneySavings,
    totalSavings,
  };
}

/**
 * Carga el dinero desde la BD y lo pone en el contexto
 * @param context
 * @returns {Promise<void>}
 */
async function getMoney(userId) {
  const start = new Date();

  console.log(`getMoney for user ${userId}`);

  let user =  await getUser(userId); //TODO: get user from context
  let billetes = await getBills(); //Maestro de billetes
  let monedas = await getCoins(); //Maestro de monedas

  const { moneyWallet, totalWallet } = await getTotal(user.id);
  const { moneySavings, totalSavings } = await getTotalSavings(user.id);

  const idMoney = moneyWallet.map(({ moneyId }) => moneyId);
  const idMoneySavings = moneySavings.map(({ moneyId }) => moneyId);

  let totalBilletesWallet = billetes.map((el) => {
    let indexMoney = idMoney.indexOf(el.id);
    let auxEl = {...el};

    if (indexMoney > -1) {
      auxEl.quantity = auxEl.quantity + moneyWallet[indexMoney].quantity;
    }
    return  auxEl;
  });

  let totalCoinsWallet = monedas.map((el) => {
    let indexMoney = idMoney.indexOf(el.id);
    let auxEl = {...el};
    if (indexMoney > -1) {
      auxEl.quantity = auxEl.quantity + moneyWallet[indexMoney].quantity;
    }
    return auxEl;
  });

  let totalBilletesSavings = billetes.map((el) => {
    let indexMoney = idMoneySavings.indexOf(el.id);
    let auxEl = {...el};
    if (indexMoney > -1) {
      auxEl.quantity = auxEl.quantity + moneySavings[indexMoney].quantity;
    }

    return auxEl;
  });

  let totalCoinsSavings = monedas.map((el) => {
    let indexMoney = idMoneySavings.indexOf(el.id);
    let auxEl = {...el};
    if (indexMoney > -1) {
      auxEl.quantity = auxEl.quantity + moneySavings[indexMoney].quantity;
    }

    return auxEl;
  });

  const end = new Date();
  const time = end - start;
  console.log(`getMoney took ${time} ms`);

  return {
    totalBilletesWallet,
    totalCoinsWallet,
    totalBilletesSavings,
    totalCoinsSavings,
    totalWallet,
    totalSavings,
  };
}

export default getMoney;
