import { redirect } from 'next/navigation';
import { getSessionFromCookies } from '@/lib/zaviAuth';

export default async function ZaviPage() {
  const session = await getSessionFromCookies();
  if (!session) {
    redirect('/zavi/login');
  }
  redirect('/zavi/dashboard');
}
