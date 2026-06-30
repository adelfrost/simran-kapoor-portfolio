import { redirect } from 'next/navigation';
import { getSessionFromCookies } from '@/lib/zaviAuth';
import { readUsers } from '@/lib/zaviUsers';
import ZaviUsersClient from './UsersClient';

export default async function ZaviUsersPage() {
  const session = await getSessionFromCookies();
  if (!session) redirect('/zavi/login');
  if (session.role !== 'admin') redirect('/zavi/dashboard');

  const allUsers = readUsers().map(({ passwordHash: _, resetToken: __, resetExpiry: ___, ...u }) => u);

  return <ZaviUsersClient session={session} users={allUsers} />;
}
