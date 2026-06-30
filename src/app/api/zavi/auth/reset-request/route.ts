import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail, updateUser } from '@/lib/zaviUsers';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json() as { email: string };

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 });
    }

    const user = findUserByEmail(email);
    if (!user) {
      // Don't reveal if email exists
      return NextResponse.json({ message: 'If that email exists, a reset token has been generated.' });
    }

    const token = crypto.randomBytes(32).toString('hex');
    const expiry = new Date(Date.now() + 60 * 60 * 1000).toISOString(); // 1 hour

    updateUser(user.id, { resetToken: token, resetExpiry: expiry });

    return NextResponse.json({
      message: 'Reset token generated.',
      token,
      resetUrl: `/zavi/reset-password?token=${token}`,
    });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
