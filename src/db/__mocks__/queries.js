/**
 * Manual mock for `src/db/queries.js`.
 *
 * Use `jest.mock('../../db/queries')` (adjust the relative path to your
 * test file) so `dataAccess/*` functions never touch a real SQLite
 * connection. All functions are jest.fn() so each test can configure
 * `mockResolvedValueOnce` / `mockRejectedValueOnce` as needed. Sensible
 * defaults are provided so screens/tests that don't care about DB data
 * still render without throwing.
 */
export const executeQuery3 = jest.fn().mockResolvedValue(undefined);
export const executeInitQuery = jest.fn().mockResolvedValue(undefined);
export const executeMigrationQuery = jest.fn().mockResolvedValue(undefined);
export const executeSelectForSingle = jest.fn().mockResolvedValue(null);
export const executeSelect = jest.fn().mockResolvedValue([]);
export const initialization = jest.fn().mockResolvedValue(undefined);
