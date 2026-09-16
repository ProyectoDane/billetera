import { executeWrite, executeSelect, executeTransaction } from '../../db/client';
import {
  applyWalletChanges,
  deleteMoneyWallet,
  getDineroWallet,
  insertMoneyToWallet,
} from '../Wallet';

jest.mock('../../db/client');

afterEach(() => {
  jest.clearAllMocks();
});

describe('Wallet dataAccess', () => {
  it('getDineroWallet reads the wallet holdings', async () => {
    executeSelect.mockResolvedValueOnce([{ id: 1 }]);

    const result = await getDineroWallet(1);

    expect(executeSelect).toHaveBeenCalledWith(expect.any(String), ['wallet', 1]);
    expect(result).toEqual([{ id: 1 }]);
  });

  it('getDineroWallet uses default user_id when not provided', async () => {
    executeSelect.mockResolvedValueOnce([]);

    await getDineroWallet();

    expect(executeSelect).toHaveBeenCalledWith(expect.any(String), ['wallet', 1]);
  });

  it('insertMoneyToWallet upserts against the wallet kind', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await insertMoneyToWallet(1, 2, 3);

    expect(executeWrite).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO MoneyHolding'),
      ['wallet', 1, 2, 3]
    );
  });

  it('insertMoneyToWallet uses defaults when not provided', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await insertMoneyToWallet();

    expect(executeWrite).toHaveBeenCalledWith(expect.any(String), ['wallet', 1, 2, 1]);
  });

  it('deleteMoneyWallet subtracts against the wallet kind', async () => {
    executeWrite.mockResolvedValue(undefined);

    await deleteMoneyWallet(1, 2, 3);

    expect(executeWrite).toHaveBeenNthCalledWith(1, expect.any(String), [3, 'wallet', 1, 2]);
  });

  it('deleteMoneyWallet uses defaults when not provided', async () => {
    executeWrite.mockResolvedValue(undefined);

    await deleteMoneyWallet();

    expect(executeWrite).toHaveBeenNthCalledWith(1, expect.any(String), [1, 'wallet', 1, 2]);
  });

  it('applyWalletChanges batches writes in a single transaction', async () => {
    executeWrite.mockResolvedValue(undefined);

    await applyWalletChanges(1, { added: [{ money_id: 2, quantity: 3 }] });

    expect(executeTransaction).toHaveBeenCalledTimes(1);
    expect(executeWrite).toHaveBeenCalledWith(expect.any(String), ['wallet', 1, 2, 3]);
  });
});
