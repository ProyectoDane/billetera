import { getUser } from '../../../dataAccess/User';
import { loadUserToContext, changeCurrentUserAndReload } from '../loadUserToContext';

jest.mock('../../../dataAccess/User');

afterEach(() => {
  jest.clearAllMocks();
});

describe('loadUserToContext', () => {
  it('fetches the user and stores it in context', async () => {
    const user = { id: 7, name: 'Juan' };
    getUser.mockResolvedValue(user);
    const context = { setCurrentUser: jest.fn() };

    const result = await loadUserToContext(7, context);

    expect(getUser).toHaveBeenCalledWith(7);
    expect(context.setCurrentUser).toHaveBeenCalledWith(user);
    expect(result).toBe(user);
  });
});

describe('changeCurrentUserAndReload', () => {
  it('only switches the user; the money reload is owned by the context effect', async () => {
    const user = { id: 7, name: 'Juan' };
    getUser.mockResolvedValue(user);
    const context = { setCurrentUser: jest.fn(), reloadMoney: jest.fn() };

    const result = await changeCurrentUserAndReload(7, context);

    expect(context.setCurrentUser).toHaveBeenCalledWith(user);
    expect(context.reloadMoney).not.toHaveBeenCalled();
    expect(result).toBe(user);
  });
});
