'use client';
import { useState } from 'react';
import { ZaviJWTPayload } from '@/lib/zaviAuth';

interface SafeUser {
  id: string;
  email: string;
  role: 'admin' | 'editor';
  name: string;
  createdAt: string;
}

interface Props {
  session: ZaviJWTPayload;
  users: SafeUser[];
}

export default function ZaviUsersClient({ session, users: initialUsers }: Props) {
  const [users, setUsers] = useState(initialUsers);
  const [showAddModal, setShowAddModal] = useState(false);
  const [resetInfo, setResetInfo] = useState<{ token: string; url: string } | null>(null);
  const [addForm, setAddForm] = useState({ name: '', email: '', password: '', role: 'editor' as 'admin' | 'editor' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    await fetch('/api/zavi/auth/logout', { method: 'POST' });
    window.location.href = '/zavi/login';
  }

  async function handleAddUser(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/zavi/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(addForm),
      });
      const data = await res.json() as SafeUser & { error?: string };
      if (!res.ok) {
        setError(data.error || 'Failed to create user');
      } else {
        setUsers(prev => [...prev, data]);
        setShowAddModal(false);
        setAddForm({ name: '', email: '', password: '', role: 'editor' });
      }
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteUser(id: string) {
    if (!confirm('Delete this user?')) return;
    const res = await fetch(`/api/zavi/users/${id}`, { method: 'DELETE' });
    if (res.ok) setUsers(prev => prev.filter(u => u.id !== id));
  }

  async function handleResetPassword(email: string) {
    const res = await fetch('/api/zavi/auth/reset-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await res.json() as { token?: string; resetUrl?: string };
    if (data.token) {
      setResetInfo({ token: data.token, url: `${window.location.origin}${data.resetUrl}` });
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f0e6]">
      {/* Header */}
      <header className="bg-[#111008] border-b border-white/[0.05] px-8 py-4">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <span className="font-display italic text-[#b8935a] text-2xl">Zavi</span>
            <nav className="flex gap-6">
              <a href="/zavi/dashboard" className="font-sans text-[13px] text-[rgba(245,240,230,0.60)] hover:text-[#f5f0e6] transition-colors">
                Dashboard
              </a>
              <a href="/zavi/users" className="font-sans text-[13px] text-[#f5f0e6] font-medium">Users</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-sans text-[13px] text-[rgba(245,240,230,0.60)]">{session.name}</span>
            <button
              onClick={handleLogout}
              className="font-sans text-[12px] text-[rgba(245,240,230,0.40)] hover:text-[#f5f0e6] border border-white/10 px-3 py-1.5 rounded-sm transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-8 py-12">
        <div className="flex items-center justify-between mb-10">
          <h1 className="font-display font-semibold text-[#1c1a16] text-4xl">Users</h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-[#b8935a] text-white font-sans text-sm font-medium px-5 py-2.5 rounded-sm hover:opacity-90"
          >
            + Add User
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-sm border border-[rgba(28,26,22,0.10)] overflow-hidden">
          <table className="w-full">
            <thead className="border-b border-[rgba(28,26,22,0.08)]">
              <tr>
                {['Name', 'Email', 'Role', 'Created', 'Actions'].map(h => (
                  <th key={h} className="text-left px-6 py-4 font-sans text-[11px] uppercase tracking-[0.15em] text-[#8c8070]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr key={user.id} className={i % 2 === 0 ? '' : 'bg-[rgba(28,26,22,0.02)]'}>
                  <td className="px-6 py-4 font-sans font-medium text-[#1c1a16] text-sm">{user.name}</td>
                  <td className="px-6 py-4 font-sans text-[#8c8070] text-sm">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`font-sans text-[11px] uppercase tracking-[0.1em] px-2 py-1 rounded-full ${
                      user.role === 'admin'
                        ? 'bg-[rgba(184,147,90,0.15)] text-[#b8935a]'
                        : 'bg-[rgba(28,26,22,0.06)] text-[#8c8070]'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-sans text-[#8c8070] text-sm">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleResetPassword(user.email)}
                        className="font-sans text-xs text-[#b8935a] hover:underline"
                      >
                        Reset PW
                      </button>
                      {user.id !== session.userId && (
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="font-sans text-xs text-red-500/60 hover:text-red-500"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Add user modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-sm p-8 w-full max-w-md shadow-2xl">
            <h2 className="font-display font-semibold text-[#1c1a16] text-2xl mb-6">Add User</h2>
            <form onSubmit={handleAddUser} className="flex flex-col gap-4">
              {(['name', 'email', 'password'] as const).map(field => (
                <div key={field}>
                  <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[#8c8070] block mb-2">
                    {field.charAt(0).toUpperCase() + field.slice(1)}
                  </label>
                  <input
                    type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
                    value={addForm[field]}
                    onChange={e => setAddForm(prev => ({ ...prev, [field]: e.target.value }))}
                    required
                    className="w-full border border-[rgba(28,26,22,0.15)] rounded-sm px-4 py-3 text-[#1c1a16] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[#8c8070] block mb-2">Role</label>
                <select
                  value={addForm.role}
                  onChange={e => setAddForm(prev => ({ ...prev, role: e.target.value as 'admin' | 'editor' }))}
                  className="w-full border border-[rgba(28,26,22,0.15)] rounded-sm px-4 py-3 text-[#1c1a16] font-sans text-sm focus:outline-none focus:border-[#b8935a]"
                >
                  <option value="editor">Editor</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <div className="flex gap-3 mt-2">
                <button type="button" onClick={() => { setShowAddModal(false); setError(''); }} className="flex-1 border border-[rgba(28,26,22,0.15)] text-[#1c1a16] font-sans text-sm py-2.5 rounded-sm hover:bg-[rgba(28,26,22,0.04)] transition-colors">Cancel</button>
                <button type="submit" disabled={loading} className="flex-1 bg-[#b8935a] text-white font-sans text-sm font-medium py-2.5 rounded-sm hover:opacity-90 disabled:opacity-50">
                  {loading ? 'Creating...' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reset token modal */}
      {resetInfo && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-sm p-8 w-full max-w-md shadow-2xl">
            <h2 className="font-display font-semibold text-[#1c1a16] text-2xl mb-4">Reset Token Generated</h2>
            <p className="font-sans text-sm text-[#8c8070] mb-4">Share this URL with the user to reset their password:</p>
            <div className="bg-[rgba(28,26,22,0.04)] border border-[rgba(28,26,22,0.10)] rounded-sm p-4 mb-4">
              <p className="font-mono text-xs text-[#1c1a16] break-all">{resetInfo.url}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => navigator.clipboard.writeText(resetInfo.url)}
                className="flex-1 border border-[rgba(28,26,22,0.15)] text-[#1c1a16] font-sans text-sm py-2.5 rounded-sm hover:bg-[rgba(28,26,22,0.04)] transition-colors"
              >
                Copy URL
              </button>
              <button onClick={() => setResetInfo(null)} className="flex-1 bg-[#1c1a16] text-[#f5f0e6] font-sans text-sm py-2.5 rounded-sm hover:opacity-90">
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
