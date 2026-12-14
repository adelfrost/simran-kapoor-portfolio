import { NextRequest, NextResponse } from 'next/server';
import { signToken, verifyPassword, COOKIE_NAME } from '@/lib/zaviAuth';
import { findUserByIdentifier } from '@/lib/zaviUsers';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as { email?: string; username?: string; password?: string };
    const identifier = (body.username || body.email || '').trim();
    const password = body.password || '';

    if (!identifier || !password) {
      return NextResponse.json({ error: 'Username/email and password required' }, { status: 400 });
    }

    const user = findUserByIdentifier(identifier);
    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = await signToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    const response = NextResponse.json({
      success: true,
      user: { id: user.id, email: user.email, role: user.role, name: user.name },
    });

    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return response;
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
