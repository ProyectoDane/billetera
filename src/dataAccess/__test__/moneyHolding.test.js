import { executeWrite, executeSelect, executeTransaction } from '../../db/client';
import { createHoldingAccess } from '../moneyHolding';

jest.mock('../../db/client');

const { getDinero, insertDinero, deleteDinero, applyChanges } = createHoldingAccess('wallet');

afterEach(() => {
  jest.clearAllMocks();
});

describe('moneyHolding - getDinero', () => {
  it('scopes the read to its own kind', async () => {
    const rows = [{ userId: 1, moneyId: 2, quantity: 3 }];
    executeSelect.mockResolvedValueOnce(rows);

    const result = await getDinero(1);

    expect(result).toEqual(rows);
    expect(executeSelect).toHaveBeenCalledWith(
      expect.stringContaining('FROM MoneyHolding AS h'),
      ['wallet', 1]
    );
  });

  it('joins Money explicitly instead of relying on a comma cross join', async () => {
    executeSelect.mockResolvedValueOnce([]);

    await getDinero(1);

    const [sql] = executeSelect.mock.calls[0];
    expect(sql).toContain('INNER JOIN Money AS m ON m.id = h.moneyId');
    expect(sql).not.toContain(', Money AS m');
  });

  it('returns undefined and logs error when the query rejects', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeSelect.mockRejectedValueOnce(new Error('boom'));

    expect(await getDinero(1)).toBeUndefined();
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});

describe('moneyHolding - insertDinero', () => {
  it('upserts in a single statement, adding to the existing quantity on conflict', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await insertDinero(1, 2, 5);

    expect(executeWrite).toHaveBeenCalledTimes(1);
    expect(executeWrite).toHaveBeenCalledWith(
      expect.stringContaining('ON CONFLICT (kind, userId, moneyId)'),
      ['wallet', 1, 2, 5]
    );
  });

  it('logs error when it throws', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeWrite.mockRejectedValueOnce(new Error('boom'));

    expect(await insertDinero(1, 2, 5)).toBeUndefined();
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});

describe('moneyHolding - deleteDinero', () => {
  it('subtracts without reading the row first, then drops depleted rows', async () => {
    executeWrite.mockResolvedValue(undefined);

    await deleteDinero(1, 2, 5);

    expect(executeWrite).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining('UPDATE MoneyHolding SET quantity = quantity - ?'),
      [5, 'wallet', 1, 2]
    );
    expect(executeWrite).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('quantity <= 0'),
      ['wallet', 1]
    );
  });

  it('logs error when it throws', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeWrite.mockRejectedValueOnce(new Error('boom'));

    expect(await deleteDinero(1, 2, 5)).toBeUndefined();
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});

describe('moneyHolding - applyChanges', () => {
  it('writes every change inside one transaction', async () => {
    executeWrite.mockResolvedValue(undefined);

    await applyChanges(1, {
      added: [{ money_id: 2, quantity: 3 }],
      removed: [{ money_id: 5, quantity: 1 }],
    });

    expect(executeTransaction).toHaveBeenCalledTimes(1);
    expect(executeWrite).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining('INSERT INTO MoneyHolding'),
      ['wallet', 1, 2, 3]
    );
    expect(executeWrite).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('UPDATE MoneyHolding'),
      [1, 'wallet', 1, 5]
    );
  });

  it('cleans up depleted rows once, not once per removal', async () => {
    executeWrite.mockResolvedValue(undefined);

    await applyChanges(1, {
      removed: [
        { money_id: 5, quantity: 1 },
        { money_id: 6, quantity: 2 },
        { money_id: 7, quantity: 3 },
      ],
    });

    const cleanups = executeWrite.mock.calls.filter(([sql]) => sql.includes('quantity <= 0'));
    expect(cleanups).toHaveLength(1);
    expect(executeWrite).toHaveBeenCalledTimes(4);
  });

  it('skips the cleanup when nothing was removed', async () => {
    executeWrite.mockResolvedValue(undefined);

    await applyChanges(1, { added: [{ money_id: 2, quantity: 3 }] });

    expect(executeWrite).toHaveBeenCalledTimes(1);
  });

  it('does not open a transaction when there is nothing to write', async () => {
    await applyChanges(1, { added: [], removed: [] });

    expect(executeTransaction).not.toHaveBeenCalled();
    expect(executeWrite).not.toHaveBeenCalled();
  });

  it('logs error when a change fails', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeWrite.mockRejectedValueOnce(new Error('boom'));

    await applyChanges(1, { added: [{ money_id: 2, quantity: 3 }] });

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});

describe('moneyHolding - kind isolation', () => {
  it('binds its own kind into every statement', async () => {
    const savings = createHoldingAccess('saving');
    executeSelect.mockResolvedValue([]);

    await savings.getDinero(1);

    expect(executeSelect).toHaveBeenCalledWith(expect.any(String), ['saving', 1]);
  });
});
