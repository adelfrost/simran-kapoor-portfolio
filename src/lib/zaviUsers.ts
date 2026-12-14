import fs from 'fs';
import path from 'path';
import { ZaviUser } from './zaviTypes';

const USERS_PATH = path.join(process.cwd(), 'data', 'users.json');

export function readUsers(): ZaviUser[] {
  try {
    const raw = fs.readFileSync(USERS_PATH, 'utf-8');
    return JSON.parse(raw) as ZaviUser[];
  } catch {
    return [];
  }
}

export function writeUsers(users: ZaviUser[]): void {
  fs.writeFileSync(USERS_PATH, JSON.stringify(users, null, 2), 'utf-8');
}

export function findUserByEmail(email: string): ZaviUser | undefined {
  return readUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
}

export function findUserByIdentifier(identifier: string): ZaviUser | undefined {
  const q = identifier.trim().toLowerCase();
  return readUsers().find(
    u =>
      (u.username && u.username.toLowerCase() === q) ||
      u.email.toLowerCase() === q
  );
}

export function findUserById(id: string): ZaviUser | undefined {
  return readUsers().find(u => u.id === id);
}

export function findUserByResetToken(token: string): ZaviUser | undefined {
  return readUsers().find(u => u.resetToken === token);
}

export function updateUser(id: string, updates: Partial<ZaviUser>): ZaviUser | null {
  const users = readUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return null;
  users[idx] = { ...users[idx], ...updates };
  writeUsers(users);
  return users[idx];
}

export function createUser(user: ZaviUser): void {
  const users = readUsers();
  users.push(user);
  writeUsers(users);
}

export function deleteUser(id: string): boolean {
  const users = readUsers();
  const filtered = users.filter(u => u.id !== id);
  if (filtered.length === users.length) return false;
  writeUsers(filtered);
  return true;
}
