import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromCookies, hashPassword } from '@/lib/zaviAuth';
import { readUsers, createUser } from '@/lib/zaviUsers';
import { ZaviUser } from '@/lib/zaviTypes';
import crypto from 'crypto';

export async function GET() {
  const session = await getSessionFromCookies();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const users = readUsers().map(({ passwordHash: _, resetToken: __, resetExpiry: ___, ...rest }) => rest);
  return NextResponse.json(users);
}

export async function POST(req: NextRequest) {
  const session = await getSessionFromCookies();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const { name, email, password, role } = await req.json() as {
      name: string;
      email: string;
      password: string;
      role: 'admin' | 'editor';
    };

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email and password required' }, { status: 400 });
    }

    const existing = readUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);
    const newUser: ZaviUser = {
      id: `usr_${crypto.randomBytes(8).toString('hex')}`,
      email,
      passwordHash,
      role: role || 'editor',
      name,
      createdAt: new Date().toISOString(),
    };

    createUser(newUser);

    const { passwordHash: _, ...safeUser } = newUser;
    return NextResponse.json(safeUser, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
