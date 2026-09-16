import { executeWrite, executeSelect, executeSelectOne } from '../../db/client';
import {
  getUser,
  getAllUsers,
  getUserProgress,
  surveyDone,
  tourDone,
  updateSurveyDone,
  updateTourDone,
  updatePhoto,
  updateName,
} from '../User';

jest.mock('../../db/client');

afterEach(() => {
  jest.clearAllMocks();
});

describe('User dataAccess', () => {
  it('getUser returns first matching row', async () => {
    executeSelectOne.mockResolvedValueOnce({ id: 1, name: 'Juan' });

    const result = await getUser(1);

    expect(result).toEqual({ id: 1, name: 'Juan' });
    expect(executeSelectOne).toHaveBeenCalledWith(
      expect.stringContaining('SELECT * FROM User WHERE id = ?'),
      [1]
    );
  });

  it('getUser returns a default new User when no rows found', async () => {
    executeSelectOne.mockResolvedValueOnce(null);

    const result = await getUser(99);

    expect(result.name).toBe('');
    expect(result.id).toBe(1);
  });

  it('getUser returns default user and logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeSelectOne.mockRejectedValueOnce(new Error('boom'));

    const result = await getUser(1);

    expect(result.name).toBe('');
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('getAllUsers returns all rows ordered by id', async () => {
    executeSelect.mockResolvedValueOnce([{ id: 1 }, { id: 2 }]);

    const result = await getAllUsers();

    expect(result).toEqual([{ id: 1 }, { id: 2 }]);
    expect(executeSelect).toHaveBeenCalledWith(
      expect.stringContaining('SELECT * FROM User ORDER BY id'),
      []
    );
  });

  it('getAllUsers returns empty array when no rows', async () => {
    executeSelect.mockResolvedValueOnce([]);

    const result = await getAllUsers();

    expect(result).toEqual([]);
  });

  it('getAllUsers returns empty array and logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeSelect.mockRejectedValueOnce(new Error('boom'));

    const result = await getAllUsers();

    expect(result).toEqual([]);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('surveyDone returns true when set', async () => {
    executeSelectOne.mockResolvedValueOnce({ surveyDone: 1 });

    const result = await surveyDone(1);

    expect(result).toBe(true);
  });

  it('surveyDone returns false when not set', async () => {
    executeSelectOne.mockResolvedValueOnce({ surveyDone: 0 });

    const result = await surveyDone(1);

    expect(result).toBe(false);
  });

  it('surveyDone returns false when the user row does not exist', async () => {
    executeSelectOne.mockResolvedValueOnce(null);

    const result = await surveyDone(1);

    expect(result).toBe(false);
  });

  it('surveyDone returns false and logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeSelectOne.mockRejectedValueOnce(new Error('boom'));

    const result = await surveyDone(1);

    expect(result).toBe(false);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('tourDone returns true when set', async () => {
    executeSelectOne.mockResolvedValueOnce({ tourDone: 1 });

    const result = await tourDone(1);

    expect(result).toBe(true);
  });

  it('tourDone returns false when not set', async () => {
    executeSelectOne.mockResolvedValueOnce({ tourDone: 0 });

    const result = await tourDone(1);

    expect(result).toBe(false);
  });

  it('tourDone returns false when the user row does not exist', async () => {
    executeSelectOne.mockResolvedValueOnce(null);

    const result = await tourDone(1);

    expect(result).toBe(false);
  });

  it('tourDone returns false and logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeSelectOne.mockRejectedValueOnce(new Error('boom'));

    const result = await tourDone(1);

    expect(result).toBe(false);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('updateSurveyDone runs UPDATE with 1 when change=true', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await updateSurveyDone(1, true);

    expect(executeWrite).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE User SET surveyDone = ? WHERE id = ?'),
      [1, 1]
    );
  });

  it('updateSurveyDone runs UPDATE with 0 when change=false', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await updateSurveyDone(1, false);

    expect(executeWrite).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE User SET surveyDone = ? WHERE id = ?'),
      [0, 1]
    );
  });

  it('updateSurveyDone logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeWrite.mockRejectedValueOnce(new Error('boom'));

    await updateSurveyDone(1, true);

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('updateTourDone runs UPDATE with 1 when change=true', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await updateTourDone(1, true);

    expect(executeWrite).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE User SET tourDone = ? WHERE id = ?'),
      [1, 1]
    );
  });

  it('updateTourDone runs UPDATE with 0 when change=false', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await updateTourDone(1, false);

    expect(executeWrite).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE User SET tourDone = ? WHERE id = ?'),
      [0, 1]
    );
  });

  it('updateTourDone logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeWrite.mockRejectedValueOnce(new Error('boom'));

    await updateTourDone(1, true);

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('updatePhoto updates the photo field', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await updatePhoto({ id: 1, photo: 'foto.png' });

    expect(executeWrite).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE User SET photo = ? WHERE id = ?'),
      ['foto.png', 1]
    );
  });

  it('updatePhoto logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeWrite.mockRejectedValueOnce(new Error('boom'));

    await updatePhoto({ id: 1, photo: 'foto.png' });

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('updateName updates the name field', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await updateName({ id: 1, name: 'Juana' });

    expect(executeWrite).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE User SET name = ? WHERE id = ?'),
      ['Juana', 1]
    );
  });

  it('updateName logs error on rejection', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeWrite.mockRejectedValueOnce(new Error('boom'));

    await updateName({ id: 1, name: 'Juana' });

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('updateSurveyDone uses default id and change when not provided', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await updateSurveyDone();

    expect(executeWrite).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE User SET surveyDone = ? WHERE id = ?'),
      [1, 1]
    );
  });

  it('updateTourDone uses default id and change when not provided', async () => {
    executeWrite.mockResolvedValueOnce(undefined);

    await updateTourDone();

    expect(executeWrite).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE User SET tourDone = ? WHERE id = ?'),
      [1, 1]
    );
  });

  it('surveyDone uses default id when not provided', async () => {
    executeSelectOne.mockResolvedValueOnce({ surveyDone: 1 });

    const result = await surveyDone();

    expect(result).toBe(true);
    expect(executeSelectOne).toHaveBeenCalledWith(expect.any(String), [1]);
  });

  it('tourDone uses default id when not provided', async () => {
    executeSelectOne.mockResolvedValueOnce({ tourDone: 1 });

    const result = await tourDone();

    expect(result).toBe(true);
    expect(executeSelectOne).toHaveBeenCalledWith(expect.any(String), [1]);
  });
  it('getUserProgress reads both flags with a single query', async () => {
    executeSelectOne.mockResolvedValueOnce({ surveyDone: 1, tourDone: 0 });

    const result = await getUserProgress(1);

    expect(result).toEqual({ surveyDone: true, tourDone: false });
    expect(executeSelectOne).toHaveBeenCalledTimes(1);
    expect(executeSelectOne).toHaveBeenCalledWith(
      expect.stringContaining('SELECT surveyDone, tourDone FROM User WHERE id = ?'),
      [1]
    );
  });

  it('getUserProgress falls back to false for a missing row', async () => {
    executeSelectOne.mockResolvedValueOnce(null);

    expect(await getUserProgress(99)).toEqual({ surveyDone: false, tourDone: false });
  });
});
