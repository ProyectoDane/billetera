import { executeWrite, executeSelect, executeTransaction } from '../../db/client';
import {
  applySavingChanges,
  deleteMoneySaving,
  getDineroSaving,
  insertMoneyToSaving,
} from '../Savings';

jest.mock('../../db/client');

afterEach(() => {
  jest.clearAllMocks();
});

describe('Savings dataAccess', () => {
  it('getDineroSaving reads the saving holdings', async () => {
    executeSelect.mockResolvedValueOnce([{ id: 1 }]);

    const result = await getDineroSaving(1);

    expect(executeSelect).toHaveBeenCalledWith(expect.any(String), ['saving', 1]);
    expect(result).toEqual([{ id: 1 }]);
  });

  it('getDineroSaving uses default user_id when not provided', async () => {
    executeSelect.mockResolvedValueOnce([]);

    await getDineroSaving();

    expect(executeSelect).toHaveBeenCalledWith(expect.any(String), ['saving', 1]);
  });

  it('insertMoneyToSaving upserts against the saving kind', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await insertMoneyToSaving(1, 2, 3);

    expect(executeWrite).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO MoneyHolding'),
      ['saving', 1, 2, 3]
    );
  });

  it('insertMoneyToSaving uses defaults when not provided', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await insertMoneyToSaving();

    expect(executeWrite).toHaveBeenCalledWith(expect.any(String), ['saving', 1, 2, 1]);
  });

  it('deleteMoneySaving subtracts against the saving kind', async () => {
    executeWrite.mockResolvedValue(undefined);

    await deleteMoneySaving(1, 2, 3);

    expect(executeWrite).toHaveBeenNthCalledWith(1, expect.any(String), [3, 'saving', 1, 2]);
  });

  it('deleteMoneySaving uses defaults when not provided', async () => {
    executeWrite.mockResolvedValue(undefined);

    await deleteMoneySaving();

    expect(executeWrite).toHaveBeenNthCalledWith(1, expect.any(String), [1, 'saving', 1, 2]);
  });

  it('applySavingChanges batches writes in a single transaction', async () => {
    executeWrite.mockResolvedValue(undefined);

    await applySavingChanges(1, { added: [{ money_id: 2, quantity: 3 }] });

    expect(executeTransaction).toHaveBeenCalledTimes(1);
    expect(executeWrite).toHaveBeenCalledWith(expect.any(String), ['saving', 1, 2, 3]);
  });
});
