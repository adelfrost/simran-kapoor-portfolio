'use client';
import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function ZaviLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/zavi/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json() as { error?: string; success?: boolean };
      if (!res.ok) {
        setError(data.error || 'Login failed');
      } else {
        router.push('/zavi/dashboard');
        router.refresh();
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#111008] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <h1 className="font-display italic text-[#b8935a] text-5xl">Zavi</h1>
          <p className="font-sans text-[rgba(245,240,230,0.60)] text-xs mt-2 tracking-widest uppercase">
            Zavi Computer Software / Dev
          </p>
          <p className="font-sans text-[rgba(245,240,230,0.40)] text-[11px] mt-1 tracking-wider">
            Contact @Adel_naufer
          </p>
        </div>

        {/* Card */}
        <div className="bg-[rgba(245,240,230,0.04)] border border-[rgba(245,240,230,0.08)] rounded-sm p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.50)] block mb-2">
                Username or Email
              </label>
              <input
                type="text"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="simranK"
                className="w-full bg-[rgba(245,240,230,0.06)] border border-[rgba(245,240,230,0.10)] rounded-sm px-4 py-3 text-[#f5f0e6] font-sans text-sm placeholder-[rgba(245,240,230,0.30)] focus:outline-none focus:border-[#b8935a] transition-colors"
              />
            </div>
            <div>
              <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.50)] block mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full bg-[rgba(245,240,230,0.06)] border border-[rgba(245,240,230,0.10)] rounded-sm px-4 py-3 text-[#f5f0e6] font-sans text-sm placeholder-[rgba(245,240,230,0.30)] focus:outline-none focus:border-[#b8935a] transition-colors"
              />
            </div>

            {error && (
              <p className="font-sans text-sm text-red-400 bg-red-400/10 px-4 py-3 rounded-sm">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#b8935a] text-white font-sans font-medium text-sm py-3 rounded-sm hover:opacity-90 transition-opacity disabled:opacity-50 mt-2"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <a
              href="/zavi/reset-password"
              className="font-sans text-xs text-[rgba(245,240,230,0.40)] hover:text-[rgba(245,240,230,0.70)] transition-colors"
            >
              Forgot password?
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
