import { executeWrite, executeSelectOne } from '../../db/client';
import {
  DEFAULT_PAYMENT_SETTINGS,
  getPaymentSettings,
  savePaymentSettings,
  deductAccountBalance,
} from '../PaymentSimulationSettings';

jest.mock('../../db/client');

afterEach(() => {
  jest.clearAllMocks();
});

describe('PaymentSimulationSettings dataAccess', () => {
  describe('getPaymentSettings', () => {
    it('returns defaults when no row found', async () => {
      executeSelectOne.mockResolvedValueOnce(null);

      const result = await getPaymentSettings(1);

      expect(result).toEqual(DEFAULT_PAYMENT_SETTINGS);
      expect(executeSelectOne).toHaveBeenCalledWith(
        'SELECT * FROM PaymentSimulationSettings WHERE userId = ?',
        [1]
      );
    });

    it('maps a full row, converting boolean-ish and numeric fields', async () => {
      executeSelectOne.mockResolvedValueOnce({
        merchantName: 'Kiosco',
        originAccountNumber: '111',
        merchantCUIT: '20-1-1',
        merchantAccountNumber: '222',
        visaEnabled: 1,
        visaLast3: '123',
        masterEnabled: 0,
        masterLast3: '',
        loanEnabled: 1,
        accountBalance: '5000',
      });

      const result = await getPaymentSettings(1);

      expect(result).toEqual({
        merchantName: 'Kiosco',
        originAccountNumber: '111',
        merchantCUIT: '20-1-1',
        merchantAccountNumber: '222',
        visaEnabled: true,
        visaLast3: '123',
        masterEnabled: false,
        masterLast3: '',
        loanEnabled: true,
        accountBalance: 5000,
      });
    });

    it('falls back to default field values when row fields are empty/falsy', async () => {
      executeSelectOne.mockResolvedValueOnce({
        merchantName: '',
        originAccountNumber: '',
        merchantCUIT: '',
        merchantAccountNumber: '',
        visaEnabled: 0,
        visaLast3: null,
        masterEnabled: 0,
        masterLast3: null,
        loanEnabled: 0,
        accountBalance: undefined,
      });

      const result = await getPaymentSettings(1);

      expect(result.merchantName).toBe(DEFAULT_PAYMENT_SETTINGS.merchantName);
      expect(result.originAccountNumber).toBe(DEFAULT_PAYMENT_SETTINGS.originAccountNumber);
      expect(result.merchantCUIT).toBe(DEFAULT_PAYMENT_SETTINGS.merchantCUIT);
      expect(result.merchantAccountNumber).toBe(DEFAULT_PAYMENT_SETTINGS.merchantAccountNumber);
      expect(result.visaLast3).toBe('');
      expect(result.masterLast3).toBe('');
      expect(result.accountBalance).toBe(DEFAULT_PAYMENT_SETTINGS.accountBalance);
    });

    it('treats accountBalance of empty string as default', async () => {
      executeSelectOne.mockResolvedValueOnce({ accountBalance: '' });

      const result = await getPaymentSettings(1);

      expect(result.accountBalance).toBe(DEFAULT_PAYMENT_SETTINGS.accountBalance);
    });

    it('returns defaults and logs error on rejection', async () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
      executeSelectOne.mockRejectedValueOnce(new Error('boom'));

      const result = await getPaymentSettings(1);

      expect(result).toEqual(DEFAULT_PAYMENT_SETTINGS);
      expect(consoleSpy).toHaveBeenCalled();
      consoleSpy.mockRestore();
    });
  });

  describe('savePaymentSettings', () => {
    it('updates existing settings when a row exists', async () => {
      executeSelectOne.mockResolvedValueOnce({ id: 1 });
      executeWrite.mockResolvedValueOnce(undefined);

      await savePaymentSettings(1, { merchantName: 'Nuevo', visaEnabled: true });

      expect(executeWrite).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE PaymentSimulationSettings'),
        expect.arrayContaining(['Nuevo', 1])
      );
    });

    it('inserts new settings when no row exists', async () => {
      executeSelectOne.mockResolvedValueOnce(null);
      executeWrite.mockResolvedValueOnce(undefined);

      await savePaymentSettings(2, { merchantName: 'Nuevo' });

      expect(executeWrite).toHaveBeenCalledWith(
        expect.stringContaining('INSERT INTO PaymentSimulationSettings'),
        expect.arrayContaining([2, 'Nuevo'])
      );
    });

    it('uses default settings when none provided', async () => {
      executeSelectOne.mockResolvedValueOnce(null);
      executeWrite.mockResolvedValueOnce(undefined);

      await savePaymentSettings(1);

      expect(executeWrite).toHaveBeenCalledWith(
        expect.stringContaining('INSERT INTO PaymentSimulationSettings'),
        expect.arrayContaining([DEFAULT_PAYMENT_SETTINGS.merchantName])
      );
    });

    it('logs error on rejection', async () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
      executeSelectOne.mockRejectedValueOnce(new Error('boom'));

      await savePaymentSettings(1, {});

      expect(consoleSpy).toHaveBeenCalled();
      consoleSpy.mockRestore();
    });
  });

  describe('deductAccountBalance', () => {
    it('deducts amount from current balance and persists', async () => {
      executeSelectOne
        .mockResolvedValueOnce({ accountBalance: 1000 }) // getPaymentSettings row
        .mockResolvedValueOnce({ id: 1 }); // savePaymentSettings existing check
      executeWrite.mockResolvedValueOnce(undefined);

      const result = await deductAccountBalance(1, 300);

      expect(result).toBe(700);
    });

    it('does not go below zero', async () => {
      executeSelectOne
        .mockResolvedValueOnce({ accountBalance: 100 })
        .mockResolvedValueOnce({ id: 1 });
      executeWrite.mockResolvedValueOnce(undefined);

      const result = await deductAccountBalance(1, 500);

      expect(result).toBe(0);
    });

    it('treats non-numeric amount as 0', async () => {
      executeSelectOne
        .mockResolvedValueOnce({ accountBalance: 100 })
        .mockResolvedValueOnce({ id: 1 });
      executeWrite.mockResolvedValueOnce(undefined);

      const result = await deductAccountBalance(1, 'not-a-number');

      expect(result).toBe(100);
    });

  });
});
