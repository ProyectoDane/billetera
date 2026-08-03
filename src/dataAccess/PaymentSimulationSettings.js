import { executeQuery3, executeSelectForSingle } from '../db/queries';

/**
 * Valores por defecto para la simulación de pagos (transferencia y QR),
 * usados cuando el usuario no configuró un valor propio, o el campo está vacío.
 */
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

const rowToSettings = (row) => ({
  merchantName: row?.merchantName || DEFAULT_PAYMENT_SETTINGS.merchantName,
  originAccountNumber: row?.originAccountNumber || DEFAULT_PAYMENT_SETTINGS.originAccountNumber,
  merchantCUIT: row?.merchantCUIT || DEFAULT_PAYMENT_SETTINGS.merchantCUIT,
  merchantAccountNumber: row?.merchantAccountNumber || DEFAULT_PAYMENT_SETTINGS.merchantAccountNumber,
  visaEnabled: !!row?.visaEnabled,
  visaLast3: row?.visaLast3 || '',
  masterEnabled: !!row?.masterEnabled,
  masterLast3: row?.masterLast3 || '',
  loanEnabled: !!row?.loanEnabled,
  accountBalance:
    row?.accountBalance === null || row?.accountBalance === undefined || row?.accountBalance === ''
      ? DEFAULT_PAYMENT_SETTINGS.accountBalance
      : Number(row.accountBalance),
});

/**
 * Obtiene la configuración de simulación de pagos del usuario (compartida
 * entre los flujos de Transferencia y QR), con valores por defecto para
 * cualquier campo vacío o no configurado.
 */
export const getPaymentSettings = async (userId = 1) => {
  try {
    const row = await executeSelectForSingle(
      'SELECT * FROM PaymentSimulationSettings WHERE userId = ?',
      [userId]
    );
    return rowToSettings(row);
  } catch (err) {
    console.log('Error getPaymentSettings: ', err);
    return rowToSettings(null);
  }
};

/**
 * Guarda (upsert) la configuración de simulación de pagos del usuario,
 * compartida entre los flujos de Transferencia y QR.
 */
export const savePaymentSettings = async (userId = 1, settings = {}) => {
  const merged = { ...DEFAULT_PAYMENT_SETTINGS, ...settings };
  try {
    const existing = await executeSelectForSingle(
      'SELECT id FROM PaymentSimulationSettings WHERE userId = ?',
      [userId]
    );
    if (existing) {
      await executeQuery3(
        `UPDATE PaymentSimulationSettings SET
          merchantName = ?, originAccountNumber = ?, merchantCUIT = ?, merchantAccountNumber = ?,
          visaEnabled = ?, visaLast3 = ?, masterEnabled = ?, masterLast3 = ?, loanEnabled = ?,
          accountBalance = ?
        WHERE userId = ?`,
        [
          merged.merchantName,
          merged.originAccountNumber,
          merged.merchantCUIT,
          merged.merchantAccountNumber,
          merged.visaEnabled ? 1 : 0,
          merged.visaLast3,
          merged.masterEnabled ? 1 : 0,
          merged.masterLast3,
          merged.loanEnabled ? 1 : 0,
          merged.accountBalance,
          userId,
        ]
      );
    } else {
      await executeQuery3(
        `INSERT INTO PaymentSimulationSettings
          (userId, merchantName, originAccountNumber, merchantCUIT, merchantAccountNumber,
           visaEnabled, visaLast3, masterEnabled, masterLast3, loanEnabled, accountBalance)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          merged.merchantName,
          merged.originAccountNumber,
          merged.merchantCUIT,
          merged.merchantAccountNumber,
          merged.visaEnabled ? 1 : 0,
          merged.visaLast3,
          merged.masterEnabled ? 1 : 0,
          merged.masterLast3,
          merged.loanEnabled ? 1 : 0,
          merged.accountBalance,
        ]
      );
    }
  } catch (err) {
    console.log('Error savePaymentSettings: ', err);
  }
};

/**
 * Descuenta `amount` del "saldo en cuenta" configurado en
 * `PaymentSimulationSettings` (no baja de 0), y persiste el nuevo valor.
 * Se usa al finalizar con éxito un pago/transferencia cuyo medio de pago
 * elegido fue "Caja de ahorro / Dinero en cuenta".
 */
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
