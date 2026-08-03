jest.mock('../../db/queries');

import { executeQuery3, executeSelect, executeSelectForSingle } from '../../db/queries';
import { getDinero, insertDinero, deleteDinero } from '../dineroBase';

afterEach(() => {
  jest.clearAllMocks();
});

describe('dineroBase - getDinero', () => {
  it('returns mapped rows when query resolves with data', async () => {
    const rows = [{ userId: 1, moneyId: 2, quantity: 3, id: 2, amount: 100 }];
    executeSelect.mockResolvedValueOnce(rows);

    const result = await getDinero('Wallet', 1);

    expect(result).toEqual(rows);
    expect(executeSelect).toHaveBeenCalledWith(
      expect.stringContaining('FROM Wallet AS w'),
      [1]
    );
  });

  it('returns empty array when no rows found', async () => {
    executeSelect.mockResolvedValueOnce([]);

    const result = await getDinero('Saving', 1);

    expect(result).toEqual([]);
  });

  it('returns undefined and logs error when query rejects', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeSelect.mockRejectedValueOnce(new Error('boom'));

    const result = await getDinero('Wallet', 1);

    expect(result).toBeUndefined();
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});

describe('dineroBase - insertDinero', () => {
  it('updates quantity when record already exists', async () => {
    executeSelectForSingle.mockResolvedValueOnce({ ret: 1 });
    executeQuery3.mockResolvedValueOnce(undefined);

    await insertDinero('Wallet', 1, 2, 5);

    expect(executeSelectForSingle).toHaveBeenCalledWith(
      expect.stringContaining('SELECT exists(SELECT 1 FROM Wallet'),
      [1, 2]
    );
    expect(executeQuery3).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE Wallet'),
      [5, 1, 2]
    );
  });

  it('inserts a new record when it does not exist', async () => {
    executeSelectForSingle.mockResolvedValueOnce({ ret: 0 });
    executeQuery3.mockResolvedValueOnce(undefined);

    await insertDinero('Saving', 1, 2, 5);

    expect(executeQuery3).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO Saving'),
      []
    );
  });

  it('logs error when it throws', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeSelectForSingle.mockRejectedValueOnce(new Error('boom'));

    const result = await insertDinero('Wallet', 1, 2, 5);

    expect(result).toBeUndefined();
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});

describe('dineroBase - deleteDinero', () => {
  it('deletes the record when quantity matches exactly', async () => {
    executeSelectForSingle.mockResolvedValueOnce({ userId: 1, moneyId: 2, quantity: 5 });
    executeQuery3.mockResolvedValueOnce(undefined);

    await deleteDinero('Wallet', 1, 2, 5);

    expect(executeQuery3).toHaveBeenCalledWith(
      expect.stringContaining('DELETE'),
      [1, 2]
    );
  });

  it('decrements quantity when it does not match exactly', async () => {
    executeSelectForSingle.mockResolvedValueOnce({ userId: 1, moneyId: 2, quantity: 10 });
    executeQuery3.mockResolvedValueOnce(undefined);

    await deleteDinero('Wallet', 1, 2, 5);

    expect(executeQuery3).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE Wallet'),
      [5, 1, 2]
    );
  });

  it('decrements quantity when record does not exist (falsy moneyRecord)', async () => {
    executeSelectForSingle.mockResolvedValueOnce(null);
    executeQuery3.mockResolvedValueOnce(undefined);

    await deleteDinero('Saving', 1, 2, 5);

    expect(executeQuery3).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE Saving'),
      [5, 1, 2]
    );
  });

  it('logs error when it throws', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeSelectForSingle.mockRejectedValueOnce(new Error('boom'));

    const result = await deleteDinero('Wallet', 1, 2, 5);

    expect(result).toBeUndefined();
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});

describe('dineroBase - default params', () => {
  it('getDinero uses default money_id when not provided', async () => {
    executeSelect.mockResolvedValueOnce([]);

    await getDinero('Wallet');

    expect(executeSelect).toHaveBeenCalledWith(expect.any(String), [1]);
  });

  it('insertDinero uses default user_id/money_id/quantity when not provided', async () => {
    executeSelectForSingle.mockResolvedValueOnce({ ret: 0 });
    executeQuery3.mockResolvedValueOnce(undefined);

    await insertDinero('Wallet');

    expect(executeSelectForSingle).toHaveBeenCalledWith(expect.any(String), [1, 2]);
    expect(executeQuery3).toHaveBeenCalledWith(expect.stringContaining('INSERT INTO Wallet'), []);
  });

  it('deleteDinero uses default user_id/money_id/quantity when not provided', async () => {
    executeSelectForSingle.mockResolvedValueOnce({ userId: 1, moneyId: 2, quantity: 1 });
    executeQuery3.mockResolvedValueOnce(undefined);

    await deleteDinero('Wallet');

    expect(executeSelectForSingle).toHaveBeenCalledWith(expect.any(String), [1, 2]);
    expect(executeQuery3).toHaveBeenCalledWith(expect.stringContaining('DELETE'), [1, 2]);
  });
});
