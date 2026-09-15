import { getDinero, insertDinero, deleteDinero } from '../dineroBase';
import { getDineroWallet, insertMoneyToWallet, deleteMoneyWallet } from '../Wallet';

jest.mock('../dineroBase');

afterEach(() => {
  jest.clearAllMocks();
});

describe('Wallet dataAccess', () => {
  it('getDineroWallet delegates to getDinero with Wallet table', async () => {
    getDinero.mockResolvedValueOnce([{ id: 1 }]);

    const result = await getDineroWallet(1);

    expect(getDinero).toHaveBeenCalledWith('Wallet', 1);
    expect(result).toEqual([{ id: 1 }]);
  });

  it('getDineroWallet uses default money_id when not provided', async () => {
    getDinero.mockResolvedValueOnce([]);

    await getDineroWallet();

    expect(getDinero).toHaveBeenCalledWith('Wallet', 1);
  });

  it('insertMoneyToWallet delegates to insertDinero with Wallet table', async () => {
    insertDinero.mockResolvedValueOnce(undefined);

    await insertMoneyToWallet(1, 2, 3);

    expect(insertDinero).toHaveBeenCalledWith('Wallet', 1, 2, 3);
  });

  it('insertMoneyToWallet uses defaults when not provided', async () => {
    insertDinero.mockResolvedValueOnce(undefined);

    await insertMoneyToWallet();

    expect(insertDinero).toHaveBeenCalledWith('Wallet', 1, 2, 1);
  });

  it('deleteMoneyWallet delegates to deleteDinero with Wallet table', async () => {
    deleteDinero.mockResolvedValueOnce(undefined);

    await deleteMoneyWallet(1, 2, 3);

    expect(deleteDinero).toHaveBeenCalledWith('Wallet', 1, 2, 3);
  });

  it('deleteMoneyWallet uses defaults when not provided', async () => {
    deleteDinero.mockResolvedValueOnce(undefined);

    await deleteMoneyWallet();

    expect(deleteDinero).toHaveBeenCalledWith('Wallet', 1, 2, 1);
  });
});
