import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/zaviAuth';
import { listSites, writeSite } from '@/lib/zaviSites';
import { ZaviSite } from '@/lib/zaviTypes';
import crypto from 'crypto';

export async function GET() {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const sites = listSites();
  return NextResponse.json(sites);
}

export async function POST(req: NextRequest) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { name, slug } = await req.json() as { name: string; slug: string };
    if (!name || !slug) {
      return NextResponse.json({ error: 'Name and slug required' }, { status: 400 });
    }

    const now = new Date().toISOString();
    const newSite: ZaviSite = {
      id: slug.toLowerCase().replace(/[^a-z0-9-]/g, '-'),
      name,
      slug,
      createdAt: now,
      updatedAt: now,
      theme: {
        colors: {
          primary: '#b8935a',
          secondary: '#1c1a16',
          background: '#f5f0e6',
          surface: 'rgba(28,26,22,0.04)',
          text: '#1c1a16',
          textMuted: '#8c8070',
          accent: '#b8935a',
          dark: '#111008',
        },
        fonts: { heading: 'Cormorant Garamond', body: 'Inter' },
        borderRadius: '2px',
      },
      pages: [
        {
          id: `page_${crypto.randomBytes(4).toString('hex')}`,
          name: 'Home',
          slug: '/',
          seoTitle: name,
          seoDescription: '',
          visible: true,
          sections: [],
        },
      ],
    };

    writeSite(newSite);
    return NextResponse.json(newSite, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
