import { NextRequest, NextResponse } from 'next/server';
import { findUserByResetToken, updateUser } from '@/lib/zaviUsers';
import { hashPassword } from '@/lib/zaviAuth';

export async function POST(req: NextRequest) {
  try {
    const { token, newPassword } = await req.json() as { token: string; newPassword: string };

    if (!token || !newPassword) {
      return NextResponse.json({ error: 'Token and new password required' }, { status: 400 });
    }

    const user = findUserByResetToken(token);
    if (!user) {
      return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 });
    }

    if (user.resetExpiry && new Date(user.resetExpiry) < new Date()) {
      return NextResponse.json({ error: 'Token has expired' }, { status: 400 });
    }

    const passwordHash = await hashPassword(newPassword);
    updateUser(user.id, { passwordHash, resetToken: undefined, resetExpiry: undefined });

    return NextResponse.json({ success: true, message: 'Password updated successfully.' });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
