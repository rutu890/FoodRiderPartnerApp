
import * as SecureStore from 'expo-secure-store';

const USERS_KEY = 'yudu_mock_users';
const SESSION_KEY = 'yudu_session';
const TOKEN_KEY = 'yudu_token';

const readUsers = async () => {
  const raw = await SecureStore.getItemAsync(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
};

const saveUsers = async users => {
  await SecureStore.setItemAsync(USERS_KEY, JSON.stringify(users));
};

const makeToken = () =>
  `mock_${Date.now()}_${Math.random().toString(36).slice(2)}`;

export const mockRegister = async values => {
  const users = await readUsers();

  const exists = users.some(user => user.mobile === values.mobile);

  if (exists) {
    throw new Error('This mobile number is already registered');
  }

  const user = {
    id: String(Date.now()),
    fullName: values.fullName.trim(),
    mobile: values.mobile.trim(),
    email: values.email.trim().toLowerCase(),
    city: values.city.trim(),
    vehicle: values.vehicle,
    password: values.password,
    createdAt: new Date().toISOString(),
  };

  await saveUsers([...users, user]);

  return user;
};

export const mockLogin = async (mobile, password) => {
  const users = await readUsers();

  const user = users.find(
    item => item.mobile === mobile.trim() && item.password === password
  );

  if (!user) {
    throw new Error('Invalid mobile number or password');
  }

  const token = makeToken();

  const safeUser = { ...user };
  delete safeUser.password;

  await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(safeUser));
  await SecureStore.setItemAsync(TOKEN_KEY, token);

  return { user: safeUser, token };
};

export const getSavedSession = async () => {
  const raw = await SecureStore.getItemAsync(SESSION_KEY);
  const token = await SecureStore.getItemAsync(TOKEN_KEY);

  if (!raw || !token) return null;

  return { user: JSON.parse(raw), token };
};

export const saveSession = async user => {
  const token = makeToken();

  await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(user));
  await SecureStore.setItemAsync(TOKEN_KEY, token);

  return { user, token };
};

export const logoutMock = async () => {
  await SecureStore.deleteItemAsync(SESSION_KEY);
  await SecureStore.deleteItemAsync(TOKEN_KEY);
};
