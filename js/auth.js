import { storage } from './utils.js';

const USERS_KEY = 'meridian_users';
const SESSION_KEY = 'meridian_session';

/**
 * DEMO ONLY: храним "пароли" в localStorage в открытом виде.
 * В продакшене — только серверный auth с bcrypt/argon2 и сессиями в httpOnly cookie.
 */

function getUsers() {
  return storage.get(USERS_KEY, []);
}
function saveUsers(users) {
  storage.set(USERS_KEY, users);
}

export function register({ email, password, name }) {
  const users = getUsers();
  if (users.some(u => u.email.toLowerCase() === email.trim().toLowerCase())) {
    return { ok: false, error: 'auth.error.emailTaken' };
  }
  const user = {
    id: 'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    email: email.trim(),
    password,
    name: name.trim(),
    createdAt: new Date().toISOString()
  };
  users.push(user);
  saveUsers(users);
  storage.set(SESSION_KEY, { userId: user.id });
  return { ok: true, user };
}

export function login({ email, password }) {
  const users = getUsers();
  const user = users.find(u =>
    u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );
  if (!user) return { ok: false, error: 'auth.error.invalid' };
  storage.set(SESSION_KEY, { userId: user.id });
  return { ok: true, user };
}

export function logout() {
  storage.remove(SESSION_KEY);
}

export function getCurrentUser() {
  const session = storage.get(SESSION_KEY);
  if (!session) return null;
  return getUsers().find(u => u.id === session.userId) || null;
}

export function isAuthed() {
  return !!getCurrentUser();
}
