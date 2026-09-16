import { executeWrite, executeSelect, executeSelectOne } from '../db/client';
import { statementsOf } from '../db/sqlFile';
import wishSql from '../db/sql/wish.sql';

const sql = statementsOf(wishSql);

export const getAllWish = async (done, userId = 1) => {
  try {
    return await executeSelect(sql.selectByUserAndStatus, [userId, done ? 1 : 0]);
  } catch (err) {
    console.log('Error: ', err);
    return [];
  }
};

export const getWishById = async (wishId) => {
  try {
    return await executeSelectOne(sql.selectById, [wishId]);
  } catch (err) {
    console.log('Error: ', err);
    return null;
  }
};

export const insertWish = async (wish) => {
  try {
    await executeWrite(sql.insert, [
      wish.name,
      wish.value,
      wish.icon,
      wish.done ? 1 : 0,
      wish.userId,
    ]);
  } catch (err) {
    console.log('Error: ', err);
  }
};

export const fulfillWish = async (wishId) => {
  try {
    await executeWrite(sql.markDone, [wishId]);
  } catch (err) {
    console.log('Error: ', err);
  }
};

export const updateWish = async (wish) => {
  try {
    await executeWrite(sql.update, [wish.name, wish.value, wish.icon, wish.id]);
  } catch (err) {
    console.log('Error: ', err);
  }
};

export const deleteWish = async (wishId) => {
  try {
    await executeWrite(sql.remove, [wishId]);
  } catch (err) {
    console.log('Error: ', err);
  }
};
