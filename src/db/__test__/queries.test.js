jest.mock('expo-sqlite', () => ({
  openDatabaseAsync: jest.fn(),
}));

describe('db/queries.js', () => {
  let fakeDb;
  let SQLite;
  let queries;

  beforeEach(() => {
    jest.resetModules();
    fakeDb = {
      runAsync: jest.fn().mockResolvedValue(undefined),
      execAsync: jest.fn().mockResolvedValue(undefined),
      getAllAsync: jest.fn().mockResolvedValue([]),
      getFirstAsync: jest.fn().mockResolvedValue(null),
    };
    // Re-require after resetModules so the mock instance matches what
    // queries.js will itself require internally.
    SQLite = require('expo-sqlite');
    SQLite.openDatabaseAsync.mockReset().mockResolvedValue(fakeDb);
    queries = require('../queries');
    delete global.db;
  });

  it('initialization opens the db, sets global.db, and runs all init/migration queries', async () => {
    await queries.initialization();

    expect(SQLite.openDatabaseAsync).toHaveBeenCalledWith('db.DaneWallet');
    expect(global.db).toBe(fakeDb);
    // execAsync called for: create tables + migrations + insert money + insert user + insert payment settings
    expect(fakeDb.execAsync).toHaveBeenCalled();
  });

  it('executeQuery3 forwards query/params to db.runAsync after initialization', async () => {
    await queries.initialization();
    fakeDb.runAsync.mockClear();

    await queries.executeQuery3('UPDATE Foo SET bar = ?', [1]);

    expect(fakeDb.runAsync).toHaveBeenCalledWith('UPDATE Foo SET bar = ?', [1]);
  });

  it('executeQuery3 returns db.runAsync result so callers can inspect changes/lastInsertRowId', async () => {
    await queries.initialization();
    fakeDb.runAsync.mockResolvedValueOnce({ changes: 0, lastInsertRowId: 0 });

    const result = await queries.executeQuery3('UPDATE Foo SET bar = ? WHERE id = ?', [1, 999]);

    expect(result).toEqual({ changes: 0, lastInsertRowId: 0 });
  });

  it('executeSelect forwards query/params to db.getAllAsync and returns result', async () => {
    await queries.initialization();
    fakeDb.getAllAsync.mockResolvedValueOnce([{ id: 1 }]);

    const result = await queries.executeSelect('SELECT * FROM Foo WHERE id = ?', [1]);

    expect(fakeDb.getAllAsync).toHaveBeenCalledWith('SELECT * FROM Foo WHERE id = ?', [1]);
    expect(result).toEqual([{ id: 1 }]);
  });

  it('executeSelectForSingle forwards query/params to db.getFirstAsync and returns result', async () => {
    await queries.initialization();
    fakeDb.getFirstAsync.mockResolvedValueOnce({ id: 1 });

    const result = await queries.executeSelectForSingle('SELECT * FROM Foo WHERE id = ?', [1]);

    expect(fakeDb.getFirstAsync).toHaveBeenCalledWith('SELECT * FROM Foo WHERE id = ?', [1]);
    expect(result).toEqual({ id: 1 });
  });

  it('executeInitQuery runs each query in order via db.execAsync', async () => {
    await queries.initialization();
    fakeDb.execAsync.mockClear();

    await queries.executeInitQuery(['QUERY_1', 'QUERY_2']);

    expect(fakeDb.execAsync).toHaveBeenNthCalledWith(1, 'QUERY_1');
    expect(fakeDb.execAsync).toHaveBeenNthCalledWith(2, 'QUERY_2');
  });

  it('executeInitQuery defaults to an empty array when queries is undefined', async () => {
    await queries.initialization();
    fakeDb.execAsync.mockClear();

    await expect(queries.executeInitQuery()).resolves.toBeUndefined();
    expect(fakeDb.execAsync).not.toHaveBeenCalled();
  });

  it('executeInitQuery logs when db is null (not yet initialized)', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    // db is still null since initialization() was never called; pass no
    // queries so the loop body never dereferences the null db.
    await queries.executeInitQuery();

    expect(consoleSpy).toHaveBeenCalledWith('db is null');
    consoleSpy.mockRestore();
  });

  it('executeMigrationQuery runs each migration query, catching individual errors', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    await queries.initialization();
    fakeDb.execAsync.mockClear();
    fakeDb.execAsync
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error('duplicate column name'));

    await queries.executeMigrationQuery(['ALTER TABLE Foo ADD COLUMN a', 'ALTER TABLE Foo ADD COLUMN b']);

    expect(fakeDb.execAsync).toHaveBeenCalledTimes(2);
    expect(consoleSpy).toHaveBeenCalledWith(
      'Migration skipped (likely already applied): ',
      'ALTER TABLE Foo ADD COLUMN b',
      'duplicate column name'
    );
    consoleSpy.mockRestore();
  });

  it('executeMigrationQuery defaults to an empty array when queries is undefined', async () => {
    await queries.initialization();
    fakeDb.execAsync.mockClear();

    await expect(queries.executeMigrationQuery()).resolves.toBeUndefined();
    expect(fakeDb.execAsync).not.toHaveBeenCalled();
  });

  it('executeMigrationQuery logs when db is null (not yet initialized)', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    await queries.executeMigrationQuery();

    expect(consoleSpy).toHaveBeenCalledWith('db is null');
    consoleSpy.mockRestore();
  });

  it('initialization logs and continues when queryCreateTables step throws', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    fakeDb.execAsync.mockRejectedValueOnce(new Error('create failed'));

    await queries.initialization();

    expect(consoleSpy).toHaveBeenCalledWith('db initialization done!');
    consoleSpy.mockRestore();
  });
});
