import { executeQuery3, executeSelect, executeSelectForSingle } from '../../db/queries';
import {
  getAllWish,
  getWishById,
  insertWish,
  fulfillWish,
  updateWish,
  deleteWish,
} from '../Wish';

jest.mock('../../db/queries');

afterEach(() => {
  jest.clearAllMocks();
});

describe('Wish dataAccess', () => {
  it('getAllWish returns wishes for a done user query', async () => {
    const wishes = [{ id: 1, name: 'Juguete', done: 1, userId: 1 }];
    executeSelect.mockResolvedValueOnce(wishes);

    const result = await getAllWish(true, 1);

    expect(result).toEqual(wishes);
    expect(executeSelect).toHaveBeenCalledWith(
      `SELECT * FROM wish WHERE userId = ? and done = ?`,
      [1, 1]
    );
  });

  it('getAllWish builds query for done=false with default userId', async () => {
    executeSelect.mockResolvedValueOnce([]);

    const result = await getAllWish(false);

    expect(result).toEqual([]);
    expect(executeSelect).toHaveBeenCalledWith(
      `SELECT * FROM wish WHERE userId = ? and done = ?`,
      [1, 0]
    );
  });

  it('getAllWish returns empty array and logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeSelect.mockRejectedValueOnce(new Error('boom'));

    const result = await getAllWish(true, 1);

    expect(result).toEqual([]);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('getWishById returns null when no row matches', async () => {
    executeSelectForSingle.mockResolvedValueOnce(null);

    const result = await getWishById(1);

    expect(result).toBeNull();
    expect(executeSelectForSingle).toHaveBeenCalledWith(`SELECT * FROM wish WHERE id = ?`, [1]);
  });

  it('getWishById returns the matching row when present', async () => {
    executeSelectForSingle.mockResolvedValueOnce({ id: 1, name: 'Juguete' });

    const result = await getWishById(1);

    expect(result).toEqual({ id: 1, name: 'Juguete' });
  });

  it('getWishById returns null and logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeSelectForSingle.mockRejectedValueOnce(new Error('boom'));

    const result = await getWishById(1);

    expect(result).toBeNull();
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('insertWish inserts wish with done as 1 when truthy', async () => {
    executeQuery3.mockResolvedValueOnce(undefined);

    await insertWish({ name: 'Bici', value: 100, icon: 'bike', done: true, userId: 1 });

    expect(executeQuery3).toHaveBeenCalledWith(
      `INSERT INTO wish (name, value, icon, done, userId) VALUES (?, ?, ?, ?, ?);`,
      ['Bici', 100, 'bike', 1, 1]
    );
  });

  it('insertWish inserts wish with done as 0 when falsy', async () => {
    executeQuery3.mockResolvedValueOnce(undefined);

    await insertWish({ name: 'Bici', value: 100, icon: 'bike', done: false, userId: 1 });

    expect(executeQuery3).toHaveBeenCalledWith(
      `INSERT INTO wish (name, value, icon, done, userId) VALUES (?, ?, ?, ?, ?);`,
      ['Bici', 100, 'bike', 0, 1]
    );
  });

  it('insertWish logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeQuery3.mockRejectedValueOnce(new Error('boom'));

    await insertWish({ name: 'Bici', value: 100, icon: 'bike', done: false, userId: 1 });

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('fulfillWish marks wish as done', async () => {
    executeQuery3.mockResolvedValueOnce(undefined);

    await fulfillWish(1);

    expect(executeQuery3).toHaveBeenCalledWith(`UPDATE wish SET done = 1 WHERE id = ?`, [1]);
  });

  it('fulfillWish logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeQuery3.mockRejectedValueOnce(new Error('boom'));

    await fulfillWish(1);

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('updateWish updates wish fields', async () => {
    executeQuery3.mockResolvedValueOnce(undefined);

    await updateWish({ id: 1, name: 'Bici nueva', value: 200, icon: 'bike2' });

    expect(executeQuery3).toHaveBeenCalledWith(
      `UPDATE wish SET name = ?, value = ?, icon= ? WHERE id = ?`,
      ['Bici nueva', 200, 'bike2', 1]
    );
  });

  it('updateWish logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeQuery3.mockRejectedValueOnce(new Error('boom'));

    await updateWish({ id: 1, name: 'Bici nueva', value: 200, icon: 'bike2' });

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('deleteWish deletes the wish', async () => {
    executeQuery3.mockResolvedValueOnce(undefined);

    await deleteWish(1);

    expect(executeQuery3).toHaveBeenCalledWith(`DELETE FROM wish WHERE id = ?`, [1]);
  });

  it('deleteWish logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeQuery3.mockRejectedValueOnce(new Error('boom'));

    await deleteWish(1);

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
