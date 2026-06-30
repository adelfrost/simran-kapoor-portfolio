import { SignJWT, jwtVerify } from 'jose';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';

const SECRET = new TextEncoder().encode(
  process.env.ZAVI_JWT_SECRET || 'zavi-builder-secret-2026'
);
const COOKIE_NAME = 'zavi_token';

export interface ZaviJWTPayload {
  userId: string;
  email: string;
  role: 'admin' | 'editor';
  name: string;
}

export async function signToken(payload: ZaviJWTPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(SECRET);
}

export async function verifyToken(token: string): Promise<ZaviJWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload as unknown as ZaviJWTPayload;
  } catch {
    return null;
  }
}

export async function getSessionFromCookies(): Promise<ZaviJWTPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export { COOKIE_NAME };
