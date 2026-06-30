import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/zaviAuth';
import { readSite } from '@/lib/zaviSites';
import { exportSiteToZip } from '@/lib/zaviExport';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const site = readSite(id);
  if (!site) return NextResponse.json({ error: 'Site not found' }, { status: 404 });

  try {
    const buffer = await exportSiteToZip(site);
    return new NextResponse(buffer as unknown as BodyInit, {
      status: 200,
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${site.slug}-export.zip"`,
      },
    });
  } catch (err) {
    console.error('Export error:', err);
    return NextResponse.json({ error: 'Export failed' }, { status: 500 });
  }
}
