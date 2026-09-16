import { executeWrite, executeSelect, executeTransaction } from '../db/client';
import { statementsOf } from '../db/sqlFile';
import moneyHoldingSql from '../db/sql/moneyHolding.sql';

const sql = statementsOf(moneyHoldingSql);

export const createHoldingAccess = (kind) => {
  const add = (user_id, { money_id, quantity }) =>
    executeWrite(sql.addQuantity, [kind, user_id, money_id, quantity]);

  const subtract = (user_id, { money_id, quantity }) =>
    executeWrite(sql.subtractQuantity, [quantity, kind, user_id, money_id]);

  const dropDepleted = (user_id) => executeWrite(sql.deleteDepletedForUser, [kind, user_id]);

  const getDinero = async (user_id = 1) => {
    try {
      return await executeSelect(sql.selectWithMoney, [kind, user_id]);
    } catch (err) {
      console.log('Error: ', err);
    }
  };

  const insertDinero = async (user_id = 1, money_id = 2, quantity = 1) => {
    try {
      return await add(user_id, { money_id, quantity });
    } catch (err) {
      console.log('Error insertDinero: ', err);
    }
  };

  const deleteDinero = async (user_id = 1, money_id = 2, quantity = 1) => {
    try {
      const result = await subtract(user_id, { money_id, quantity });
      await dropDepleted(user_id);
      return result;
    } catch (err) {
      console.log('Error: ', err);
    }
  };

  const applyChanges = async (user_id = 1, { added = [], removed = [] } = {}) => {
    if (added.length === 0 && removed.length === 0) return;

    try {
      await executeTransaction(async () => {
        for (const change of added) {
          await add(user_id, change);
        }
        for (const change of removed) {
          await subtract(user_id, change);
        }
        if (removed.length > 0) await dropDepleted(user_id);
      });
    } catch (err) {
      console.log('Error applyChanges: ', err);
    }
  };

  return { getDinero, insertDinero, deleteDinero, applyChanges };
};
