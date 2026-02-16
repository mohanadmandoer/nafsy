import { SUPER_ADMIN_EMAIL } from '../constants';

// Simulated database in local storage for persistence across reloads in this demo
const ALLOWED_USERS_KEY = 'nafsy_allowed_users';

export const getAllowedUsers = (): string[] => {
  const stored = localStorage.getItem(ALLOWED_USERS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return [SUPER_ADMIN_EMAIL];
};

export const addAllowedUser = (email: string) => {
  const current = getAllowedUsers();
  if (!current.includes(email)) {
    const updated = [...current, email];
    localStorage.setItem(ALLOWED_USERS_KEY, JSON.stringify(updated));
    return updated;
  }
  return current;
};

export const removeAllowedUser = (email: string) => {
  if (email === SUPER_ADMIN_EMAIL) return getAllowedUsers(); // Cannot remove super admin
  const current = getAllowedUsers();
  const updated = current.filter(e => e !== email);
  localStorage.setItem(ALLOWED_USERS_KEY, JSON.stringify(updated));
  return updated;
};

export const checkIsAllowed = (email: string): boolean => {
  const allowed = getAllowedUsers();
  return allowed.includes(email);
};
