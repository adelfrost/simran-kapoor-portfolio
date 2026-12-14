'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ZaviSite } from '@/lib/zaviTypes';
import { ZaviJWTPayload } from '@/lib/zaviAuth';

interface Props {
  session: ZaviJWTPayload;
  sites: ZaviSite[];
}

export default function ZaviDashboardClient({ session, sites: initialSites }: Props) {
  const router = useRouter();
  const [sites, setSites] = useState(initialSites);
  const [showNewModal, setShowNewModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  async function handleLogout() {
    await fetch('/api/zavi/auth/logout', { method: 'POST' });
    router.push('/zavi/login');
    router.refresh();
  }

  async function handleCreateSite(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    setError('');
    try {
      const res = await fetch('/api/zavi/sites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName, slug: newSlug }),
      });
      const data = await res.json() as ZaviSite & { error?: string };
      if (!res.ok) {
        setError(data.error || 'Failed to create site');
      } else {
        setSites(prev => [...prev, data]);
        setShowNewModal(false);
        setNewName('');
        setNewSlug('');
      }
    } catch {
      setError('Network error');
    } finally {
      setCreating(false);
    }
  }

  async function handleDeleteSite(id: string) {
    if (!confirm('Delete this site? This cannot be undone.')) return;
    const res = await fetch(`/api/zavi/sites/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setSites(prev => prev.filter(s => s.id !== id));
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f0e6]">
      {/* Header */}
      <header className="bg-[#111008] border-b border-white/[0.05] px-8 py-4">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <span className="font-display italic text-[#b8935a] text-2xl leading-none">Zavi</span>
              <span className="font-sans text-[10px] text-[rgba(245,240,230,0.45)] tracking-wider mt-0.5">
                Zavi Computer Software / Dev · Contact @Adel_naufer
              </span>
            </div>
            <nav className="hidden md:flex gap-6">
              <a href="/zavi/dashboard" className="font-sans text-[13px] text-[#f5f0e6] font-medium">
                Dashboard
              </a>
              <a href="/zavi/site" className="font-sans text-[13px] text-[rgba(245,240,230,0.60)] hover:text-[#f5f0e6] transition-colors">
                Live Site
              </a>
              {session.role === 'admin' && (
                <a href="/zavi/users" className="font-sans text-[13px] text-[rgba(245,240,230,0.60)] hover:text-[#f5f0e6] transition-colors">
                  Users
                </a>
              )}
              <a href="/zavi/account" className="font-sans text-[13px] text-[rgba(245,240,230,0.60)] hover:text-[#f5f0e6] transition-colors">
                Account
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-sans text-[13px] text-[rgba(245,240,230,0.60)]">{session.name}</span>
            <button
              onClick={handleLogout}
              className="font-sans text-[12px] text-[rgba(245,240,230,0.40)] hover:text-[#f5f0e6] transition-colors border border-white/10 px-3 py-1.5 rounded-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-[1280px] mx-auto px-8 py-12">
        {/* Prominent: edit the live portfolio */}
        <a
          href="/zavi/site"
          className="group block mb-12 rounded-md overflow-hidden border border-[rgba(28,26,22,0.10)] bg-[#111008] hover:shadow-xl transition-shadow"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-8">
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#b8935a] mb-2">
                Live Portfolio
              </p>
              <h2 className="font-display font-semibold text-[#f5f0e6] text-3xl">
                Edit Live Site — Diana Ramirez
              </h2>
              <p className="font-sans text-sm text-[rgba(245,240,230,0.55)] mt-2 max-w-xl">
                Update every section of the live website — text, photos, videos, colours, links and pages — no code required.
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-2 bg-[#b8935a] text-[#111008] font-sans text-sm font-semibold px-5 py-3 rounded-sm group-hover:opacity-90 transition-opacity">
              Open editor →
            </span>
          </div>
        </a>

        <div className="flex items-center justify-between mb-10">
          <h1 className="font-display font-semibold text-[#1c1a16] text-4xl">Your Sites</h1>
          <button
            onClick={() => setShowNewModal(true)}
            className="bg-[#b8935a] text-white font-sans text-sm font-medium px-5 py-2.5 rounded-sm hover:opacity-90 transition-opacity"
          >
            + New Site
          </button>
        </div>

        {/* Sites grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sites.map(site => (
            <div
              key={site.id}
              className="border border-[rgba(28,26,22,0.10)] rounded-sm p-6 bg-white hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="font-sans font-semibold text-[#1c1a16] text-base">{site.name}</h2>
                  <p className="font-sans text-xs text-[#8c8070] mt-1">/{site.slug}</p>
                </div>
                <div
                  className="w-8 h-8 rounded-sm flex items-center justify-center text-[10px] font-bold"
                  style={{ background: site.theme.colors.primary, color: 'white' }}
                >
                  {site.name.charAt(0).toUpperCase()}
                </div>
              </div>
              <p className="font-sans text-xs text-[#8c8070] mb-6">
                Updated {new Date(site.updatedAt).toLocaleDateString()}
              </p>
              <div className="flex gap-2 flex-wrap">
                <a
                  href={`/zavi/editor/${site.id}`}
                  className="flex-1 bg-[#1c1a16] text-[#f5f0e6] font-sans text-xs font-medium py-2 rounded-sm text-center hover:opacity-90 transition-opacity"
                >
                  Edit
                </a>
                <a
                  href={`/api/zavi/export/${site.id}`}
                  className="font-sans text-xs text-[#8c8070] border border-[rgba(28,26,22,0.10)] px-3 py-2 rounded-sm hover:bg-[rgba(28,26,22,0.04)] transition-colors"
                >
                  Export
                </a>
                {site.id !== 'diana' && (
                  <button
                    onClick={() => handleDeleteSite(site.id)}
                    className="font-sans text-xs text-red-500/60 hover:text-red-500 transition-colors px-3 py-2"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* New site card */}
          <button
            onClick={() => setShowNewModal(true)}
            className="border-2 border-dashed border-[rgba(28,26,22,0.15)] rounded-sm p-6 flex flex-col items-center justify-center gap-3 hover:border-[#b8935a] hover:bg-[rgba(184,147,90,0.04)] transition-all min-h-[200px] group"
          >
            <span className="text-3xl text-[rgba(28,26,22,0.20)] group-hover:text-[#b8935a] transition-colors">+</span>
            <span className="font-sans text-sm text-[#8c8070] group-hover:text-[#b8935a] transition-colors">
              New Site
            </span>
          </button>
        </div>
      </main>

      {/* New site modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-sm p-8 w-full max-w-md shadow-2xl">
            <h2 className="font-display font-semibold text-[#1c1a16] text-2xl mb-6">Create New Site</h2>
            <form onSubmit={handleCreateSite} className="flex flex-col gap-5">
              <div>
                <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[#8c8070] block mb-2">
                  Site Name
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={e => {
                    setNewName(e.target.value);
                    if (!newSlug) setNewSlug(e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''));
                  }}
                  required
                  placeholder="My Awesome Site"
                  className="w-full border border-[rgba(28,26,22,0.15)] rounded-sm px-4 py-3 text-[#1c1a16] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
                />
              </div>
              <div>
                <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[#8c8070] block mb-2">
                  Slug (URL identifier)
                </label>
                <input
                  type="text"
                  value={newSlug}
                  onChange={e => setNewSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                  required
                  placeholder="my-awesome-site"
                  className="w-full border border-[rgba(28,26,22,0.15)] rounded-sm px-4 py-3 text-[#1c1a16] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
                />
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <div className="flex gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => { setShowNewModal(false); setError(''); }}
                  className="flex-1 border border-[rgba(28,26,22,0.15)] text-[#1c1a16] font-sans text-sm py-2.5 rounded-sm hover:bg-[rgba(28,26,22,0.04)] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="flex-1 bg-[#b8935a] text-white font-sans text-sm font-medium py-2.5 rounded-sm hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {creating ? 'Creating...' : 'Create Site'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
