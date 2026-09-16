import { executeSelect } from '../db/client';
import { statementsOf } from '../db/sqlFile';
import moneySql from '../db/sql/money.sql';

const sql = statementsOf(moneySql);

const BILLS = 0;
const COINS = 1;

const cache = new Map();

const loadMoney = async (isCoins) => {
  try {
    const rows = await executeSelect(sql.selectByKind, [isCoins]);
    return rows.map(({ id, amount, image, isCoins: isCoin }) => ({
      id,
      amount,
      image,
      isCoins: !!isCoin,
      quantity: 0,
    }));
  } catch (err) {
    console.log('Error: ', err);
    return [];
  }
};

const getMoneyOfKind = async (kind) => {
  if (cache.has(kind)) return cache.get(kind);

  const money = await loadMoney(kind);
  if (money.length > 0) cache.set(kind, money);
  return money;
};

export const getBills = () => getMoneyOfKind(BILLS);

export const getCoins = () => getMoneyOfKind(COINS);
