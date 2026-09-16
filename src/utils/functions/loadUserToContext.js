import { getUser } from '../../dataAccess/User';

export async function loadUserToContext(id, context) {
  const user = await getUser(id);
  context.setCurrentUser(user);
  return user;
}

export async function changeCurrentUserAndReload(id, context) {
  return loadUserToContext(id, context);
}
