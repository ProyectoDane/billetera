import { executeWrite, executeSelect, executeSelectOne } from '../db/client';
import { statementsOf } from '../db/sqlFile';
import userSql from '../db/sql/user.sql';
import { User } from '../models/User';

const sql = statementsOf(userSql);

export const getUser = async (userId) => {
  try {
    return (await executeSelectOne(sql.selectById, [userId])) ?? new User();
  } catch (err) {
    console.log('Error: ', err);
    return new User();
  }
};

export const getAllUsers = async () => {
  try {
    return await executeSelect(sql.selectAll, []);
  } catch (err) {
    console.log('Error: ', err);
    return [];
  }
};

export const getUserProgress = async (id = 1) => {
  try {
    const row = await executeSelectOne(sql.selectProgress, [id]);
    return { surveyDone: !!row?.surveyDone, tourDone: !!row?.tourDone };
  } catch (err) {
    console.log('Error: ', err);
    return { surveyDone: false, tourDone: false };
  }
};

export const surveyDone = async (id = 1) => (await getUserProgress(id)).surveyDone;

export const tourDone = async (id = 1) => (await getUserProgress(id)).tourDone;

export const updateSurveyDone = async (id = 1, change = true) => {
  try {
    await executeWrite(sql.updateSurveyDone, [change ? 1 : 0, id]);
  } catch (err) {
    console.log('Error: ', err);
  }
};

export const updateTourDone = async (id = 1, change = true) => {
  try {
    await executeWrite(sql.updateTourDone, [change ? 1 : 0, id]);
  } catch (err) {
    console.log('Error: ', err);
  }
};

export const updatePhoto = async (user) => {
  try {
    await executeWrite(sql.updatePhoto, [user.photo, user.id]);
  } catch (err) {
    console.log('Error: ', err);
  }
};

export const updateName = async (user) => {
  try {
    await executeWrite(sql.updateName, [user.name, user.id]);
  } catch (err) {
    console.log('Error: ', err);
  }
};
