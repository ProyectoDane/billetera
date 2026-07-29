import { executeQuery3, executeSelectForSingle } from '../db/queries';

/**
 * Valores por defecto para la simulación de transferencia (usados cuando el
 * usuario no configuró un valor propio, o el campo está vacío).
 */
export const DEFAULT_TRANSFER_SETTINGS = {
  merchantName: 'Supermercado Ramón',
  originAccountNumber: '2643000900010358135019',
  merchantCUIT: '20-27826151-5',
  merchantAccountNumber: '2850590940090418135201',
  visaEnabled: false,
  visaLast3: '',
  masterEnabled: false,
  masterLast3: '',
  loanEnabled: false,
};

const rowToSettings = (row) => ({
  merchantName: row?.merchantName || DEFAULT_TRANSFER_SETTINGS.merchantName,
  originAccountNumber: row?.originAccountNumber || DEFAULT_TRANSFER_SETTINGS.originAccountNumber,
  merchantCUIT: row?.merchantCUIT || DEFAULT_TRANSFER_SETTINGS.merchantCUIT,
  merchantAccountNumber: row?.merchantAccountNumber || DEFAULT_TRANSFER_SETTINGS.merchantAccountNumber,
  visaEnabled: !!row?.visaEnabled,
  visaLast3: row?.visaLast3 || '',
  masterEnabled: !!row?.masterEnabled,
  masterLast3: row?.masterLast3 || '',
  loanEnabled: !!row?.loanEnabled,
});

/**
 * Obtiene la configuración de simulación de transferencia del usuario, con
 * valores por defecto para cualquier campo vacío o no configurado.
 */
export const getTransferSettings = async (userId = 1) => {
  try {
    const row = await executeSelectForSingle(
      'SELECT * FROM TransferSimulationSettings WHERE userId = ?',
      [userId]
    );
    return rowToSettings(row);
  } catch (err) {
    console.log('Error getTransferSettings: ', err);
    return rowToSettings(null);
  }
};

/**
 * Guarda (upsert) la configuración de simulación de transferencia del usuario.
 */
export const saveTransferSettings = async (userId = 1, settings = {}) => {
  const merged = { ...DEFAULT_TRANSFER_SETTINGS, ...settings };
  try {
    const existing = await executeSelectForSingle(
      'SELECT id FROM TransferSimulationSettings WHERE userId = ?',
      [userId]
    );
    if (existing) {
      await executeQuery3(
        `UPDATE TransferSimulationSettings SET
          merchantName = ?, originAccountNumber = ?, merchantCUIT = ?, merchantAccountNumber = ?,
          visaEnabled = ?, visaLast3 = ?, masterEnabled = ?, masterLast3 = ?, loanEnabled = ?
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
          userId,
        ]
      );
    } else {
      await executeQuery3(
        `INSERT INTO TransferSimulationSettings
          (userId, merchantName, originAccountNumber, merchantCUIT, merchantAccountNumber,
           visaEnabled, visaLast3, masterEnabled, masterLast3, loanEnabled)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
        ]
      );
    }
  } catch (err) {
    console.log('Error saveTransferSettings: ', err);
  }
};
