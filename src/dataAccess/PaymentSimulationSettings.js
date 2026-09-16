import { executeWrite, executeSelectOne } from '../db/client';
import { statementsOf } from '../db/sqlFile';
import paymentSettingsSql from '../db/sql/paymentSettings.sql';

const sql = statementsOf(paymentSettingsSql);

export const DEFAULT_PAYMENT_SETTINGS = {
  merchantName: 'Supermercado Ramón',
  originAccountNumber: '2643000900010358135019',
  merchantCUIT: '20-27826151-5',
  merchantAccountNumber: '2850590940090418135201',
  visaEnabled: false,
  visaLast3: '',
  masterEnabled: false,
  masterLast3: '',
  loanEnabled: false,
  accountBalance: 100000,
};

const isBlank = (value) => value === null || value === undefined || value === '';

const rowToSettings = (row) => ({
  merchantName: row?.merchantName || DEFAULT_PAYMENT_SETTINGS.merchantName,
  originAccountNumber: row?.originAccountNumber || DEFAULT_PAYMENT_SETTINGS.originAccountNumber,
  merchantCUIT: row?.merchantCUIT || DEFAULT_PAYMENT_SETTINGS.merchantCUIT,
  merchantAccountNumber:
    row?.merchantAccountNumber || DEFAULT_PAYMENT_SETTINGS.merchantAccountNumber,
  visaEnabled: !!row?.visaEnabled,
  visaLast3: row?.visaLast3 || '',
  masterEnabled: !!row?.masterEnabled,
  masterLast3: row?.masterLast3 || '',
  loanEnabled: !!row?.loanEnabled,
  accountBalance: isBlank(row?.accountBalance)
    ? DEFAULT_PAYMENT_SETTINGS.accountBalance
    : Number(row.accountBalance),
});

const settingsToParams = (settings) => [
  settings.merchantName,
  settings.originAccountNumber,
  settings.merchantCUIT,
  settings.merchantAccountNumber,
  settings.visaEnabled ? 1 : 0,
  settings.visaLast3,
  settings.masterEnabled ? 1 : 0,
  settings.masterLast3,
  settings.loanEnabled ? 1 : 0,
  settings.accountBalance,
];

export const getPaymentSettings = async (userId = 1) => {
  try {
    return rowToSettings(await executeSelectOne(sql.selectByUser, [userId]));
  } catch (err) {
    console.log('Error getPaymentSettings: ', err);
    return rowToSettings(null);
  }
};

export const savePaymentSettings = async (userId = 1, settings = {}) => {
  const merged = { ...DEFAULT_PAYMENT_SETTINGS, ...settings };
  try {
    const existing = await executeSelectOne(sql.selectIdByUser, [userId]);

    if (existing) {
      await executeWrite(sql.updateByUser, [...settingsToParams(merged), userId]);
    } else {
      await executeWrite(sql.insert, [userId, ...settingsToParams(merged)]);
    }
  } catch (err) {
    console.log('Error savePaymentSettings: ', err);
  }
};

export const deductAccountBalance = async (userId = 1, amount = 0) => {
  try {
    const current = await getPaymentSettings(userId);
    const newBalance = Math.max(0, (current.accountBalance || 0) - (Number(amount) || 0));
    await savePaymentSettings(userId, { ...current, accountBalance: newBalance });
    return newBalance;
  } catch (err) {
    console.log('Error deductAccountBalance: ', err);
    return null;
  }
};
