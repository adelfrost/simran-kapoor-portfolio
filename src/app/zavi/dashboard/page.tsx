import { redirect } from 'next/navigation';
import { getSessionFromCookies } from '@/lib/zaviAuth';
import { listSites } from '@/lib/zaviSites';
import ZaviDashboardClient from './DashboardClient';

export default async function ZaviDashboardPage() {
  const session = await getSessionFromCookies();
  if (!session) redirect('/zavi/login');

  const sites = listSites();

  return <ZaviDashboardClient session={session} sites={sites} />;
}
