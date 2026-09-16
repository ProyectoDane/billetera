jest.mock('expo-sqlite', () => ({
  openDatabaseAsync: jest.fn(),
}));

jest.mock('../migrations', () => ({
  ...jest.requireActual('../migrations'),
  detectLegacyVersion: jest.fn(),
}));

const LATEST_VERSION = 5;

describe('db/client.js', () => {
  let fakeDb;
  let SQLite;
  let queries;
  let detectLegacyVersion;
  let userVersion;

  const stampedVersions = () =>
    fakeDb.execAsync.mock.calls
      .map(([sql]) => /^PRAGMA user_version = (\d+)$/.exec(sql))
      .filter(Boolean)
      .map(([, version]) => Number(version));

  beforeEach(() => {
    jest.resetModules();
    userVersion = 0;
    fakeDb = {
      runAsync: jest.fn().mockResolvedValue(undefined),
      execAsync: jest.fn().mockResolvedValue(undefined),
      getAllAsync: jest.fn().mockResolvedValue([]),
      getFirstAsync: jest.fn(async (query) =>
        query === 'PRAGMA user_version' ? { user_version: userVersion } : null
      ),
      withTransactionAsync: jest.fn(async (work) => work()),
    };
    SQLite = require('expo-sqlite');
    SQLite.openDatabaseAsync.mockReset().mockResolvedValue(fakeDb);
    detectLegacyVersion = require('../migrations').detectLegacyVersion;
    detectLegacyVersion.mockReset().mockResolvedValue(0);
    queries = require('../client');
    delete global.db;
  });

  it('opens the database once and exposes it on global.db', async () => {
    await Promise.all([queries.initialization(), queries.initialization()]);
    await queries.initialization();

    expect(SQLite.openDatabaseAsync).toHaveBeenCalledWith('db.DaneWallet');
    expect(SQLite.openDatabaseAsync).toHaveBeenCalledTimes(1);
    expect(global.db).toBe(fakeDb);
  });

  it('runs every migration on a fresh database and stamps each version', async () => {
    await queries.initialization();

    expect(stampedVersions()).toEqual([1, 2, 3, 4, 5]);
    expect(fakeDb.withTransactionAsync).toHaveBeenCalledTimes(LATEST_VERSION);
  });

  it('seeds reference data through parameterized inserts on a fresh database', async () => {
    await queries.initialization();

    expect(fakeDb.runAsync).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO Money'),
      ['10BelgranoNuevo.png', 10, 0, '10BelgranoNuevo.png']
    );
  });

  it('skips every migration when the stamped version is already the latest', async () => {
    userVersion = LATEST_VERSION;

    await queries.initialization();

    expect(detectLegacyVersion).not.toHaveBeenCalled();
    expect(fakeDb.execAsync).not.toHaveBeenCalled();
    expect(fakeDb.runAsync).not.toHaveBeenCalled();
  });

  it('stamps the detected version of an unversioned database without replaying migrations', async () => {
    detectLegacyVersion.mockResolvedValue(LATEST_VERSION);

    await queries.initialization();

    expect(stampedVersions()).toEqual([LATEST_VERSION]);
    expect(fakeDb.withTransactionAsync).not.toHaveBeenCalled();
  });

  it('runs only the migrations newer than the detected version', async () => {
    detectLegacyVersion.mockResolvedValue(2);

    await queries.initialization();

    expect(stampedVersions()).toEqual([2, 3, 4, 5]);
    expect(fakeDb.withTransactionAsync).toHaveBeenCalledTimes(3);
  });

  it('stops the migration chain and logs when a migration fails', async () => {
    detectLegacyVersion.mockResolvedValue(2);
    fakeDb.execAsync.mockImplementation(async (sql) => {
      if (sql.includes('idx_wallet_user_money_unique')) throw new Error('no such table: Wallet');
    });
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    await queries.initialization();

    expect(consoleSpy).toHaveBeenCalledWith(
      'Migration 3 (unique-money-indexes) failed: ',
      'no such table: Wallet'
    );
    expect(fakeDb.runAsync).not.toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('executeWrite forwards query/params to db.runAsync and returns its result', async () => {
    await queries.initialization();
    fakeDb.runAsync.mockClear().mockResolvedValueOnce({ changes: 1, lastInsertRowId: 7 });

    const result = await queries.executeWrite('UPDATE Foo SET bar = ?', [1]);

    expect(fakeDb.runAsync).toHaveBeenCalledWith('UPDATE Foo SET bar = ?', [1]);
    expect(result).toEqual({ changes: 1, lastInsertRowId: 7 });
  });

  it('executeSelect initializes the database on demand when called before initialization', async () => {
    fakeDb.getAllAsync.mockResolvedValue([{ id: 1 }]);

    const result = await queries.executeSelect('SELECT * FROM Foo', []);

    expect(SQLite.openDatabaseAsync).toHaveBeenCalledWith('db.DaneWallet');
    expect(fakeDb.getAllAsync).toHaveBeenCalledWith('SELECT * FROM Foo', []);
    expect(result).toEqual([{ id: 1 }]);
  });

  it('executeSelectOne forwards query/params to db.getFirstAsync and returns result', async () => {
    await queries.initialization();
    fakeDb.getFirstAsync.mockResolvedValueOnce({ id: 1 });

    const result = await queries.executeSelectOne('SELECT * FROM Foo WHERE id = ?', [1]);

    expect(fakeDb.getFirstAsync).toHaveBeenCalledWith('SELECT * FROM Foo WHERE id = ?', [1]);
    expect(result).toEqual({ id: 1 });
  });

  it('executeTransaction runs the callback inside db.withTransactionAsync', async () => {
    await queries.initialization();
    fakeDb.withTransactionAsync.mockClear();
    const work = jest.fn().mockResolvedValue(undefined);

    await queries.executeTransaction(work);

    expect(fakeDb.withTransactionAsync).toHaveBeenCalledWith(work);
    expect(work).toHaveBeenCalled();
  });
  it('runs the post-baseline migrations on a database detected at the legacy ceiling', async () => {
    detectLegacyVersion.mockResolvedValue(4);

    await queries.initialization();

    expect(stampedVersions()).toEqual([4, 5]);
    expect(fakeDb.withTransactionAsync).toHaveBeenCalledTimes(1);
  });
});
