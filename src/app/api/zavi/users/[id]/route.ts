import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromCookies, hashPassword } from '@/lib/zaviAuth';
import { findUserById, updateUser, deleteUser } from '@/lib/zaviUsers';

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionFromCookies();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;
  const user = findUserById(id);
  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  try {
    const body = await req.json() as {
      name?: string;
      email?: string;
      password?: string;
      role?: 'admin' | 'editor';
    };

    const updates: Partial<typeof user> = {};
    if (body.name) updates.name = body.name;
    if (body.email) updates.email = body.email;
    if (body.role) updates.role = body.role;
    if (body.password) updates.passwordHash = await hashPassword(body.password);

    const updated = updateUser(id, updates);
    if (!updated) return NextResponse.json({ error: 'Update failed' }, { status: 500 });

    const { passwordHash: _, resetToken: __, resetExpiry: ___, ...safeUser } = updated;
    return NextResponse.json(safeUser);
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionFromCookies();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;

  // Prevent deleting yourself
  if (session.userId === id) {
    return NextResponse.json({ error: 'Cannot delete your own account' }, { status: 400 });
  }

  const success = deleteUser(id);
  if (!success) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  return NextResponse.json({ success: true });
}
