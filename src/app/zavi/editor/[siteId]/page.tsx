import { redirect } from 'next/navigation';
import { getSessionFromCookies } from '@/lib/zaviAuth';
import { readSite } from '@/lib/zaviSites';
import EditorShell from '@/components/zavi/editor/EditorShell';

interface Props {
  params: Promise<{ siteId: string }>;
}

export default async function EditorPage({ params }: Props) {
  const session = await getSessionFromCookies();
  if (!session) redirect('/zavi/login');

  const { siteId } = await params;
  const site = readSite(siteId);
  if (!site) redirect('/zavi/dashboard');

  return <EditorShell initialSite={site} />;
}
