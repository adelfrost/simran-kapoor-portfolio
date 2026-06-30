import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/zaviAuth';
import { readSite, writeSite, deleteSite } from '@/lib/zaviSites';
import { ZaviSite } from '@/lib/zaviTypes';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const site = readSite(id);
  if (!site) return NextResponse.json({ error: 'Site not found' }, { status: 404 });

  return NextResponse.json(site);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const existing = readSite(id);
  if (!existing) return NextResponse.json({ error: 'Site not found' }, { status: 404 });

  try {
    const body = await req.json() as Partial<ZaviSite>;
    const updated: ZaviSite = {
      ...existing,
      ...body,
      id: existing.id, // prevent id change
      updatedAt: new Date().toISOString(),
    };
    writeSite(updated);
    return NextResponse.json(updated);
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
  if (id === 'diana') {
    return NextResponse.json({ error: 'Cannot delete the demo site' }, { status: 400 });
  }

  const success = deleteSite(id);
  if (!success) return NextResponse.json({ error: 'Site not found' }, { status: 404 });

  return NextResponse.json({ success: true });
}
