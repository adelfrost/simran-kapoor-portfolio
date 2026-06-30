'use client';
import { useState, FormEvent, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

function ResetContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');

  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [resetToken, setResetToken] = useState('');

  async function handleRequestReset(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/zavi/auth/reset-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json() as { token?: string; resetUrl?: string; message?: string };
      if (data.token) {
        setResetToken(data.token);
        setMessage(`Reset token generated. Share this URL with the user:\n${window.location.origin}${data.resetUrl}`);
      } else {
        setMessage(data.message || 'Done.');
      }
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirmReset(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/zavi/auth/reset-confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword }),
      });
      const data = await res.json() as { success?: boolean; error?: string };
      if (res.ok) {
        setMessage('Password updated! Redirecting to login...');
        setTimeout(() => router.push('/zavi/login'), 2000);
      } else {
        setError(data.error || 'Reset failed');
      }
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#111008] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <h1 className="font-display italic text-[#b8935a] text-5xl">Zavi</h1>
          <p className="font-sans text-[rgba(245,240,230,0.50)] text-sm mt-2 tracking-widest uppercase">
            {token ? 'Set New Password' : 'Reset Password'}
          </p>
        </div>

        <div className="bg-[rgba(245,240,230,0.04)] border border-[rgba(245,240,230,0.08)] rounded-sm p-8">
          {!token ? (
            <form onSubmit={handleRequestReset} className="flex flex-col gap-5">
              <div>
                <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.50)] block mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="w-full bg-[rgba(245,240,230,0.06)] border border-[rgba(245,240,230,0.10)] rounded-sm px-4 py-3 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
                />
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
              {message && (
                <div className="bg-[rgba(184,147,90,0.10)] border border-[#b8935a]/20 rounded-sm p-4">
                  <p className="font-sans text-sm text-[#f5f0e6] whitespace-pre-line">{message}</p>
                  {resetToken && (
                    <button
                      type="button"
                      onClick={() => navigator.clipboard.writeText(resetToken)}
                      className="mt-3 text-xs text-[#b8935a] hover:underline"
                    >
                      Copy token
                    </button>
                  )}
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#b8935a] text-white font-sans font-medium text-sm py-3 rounded-sm hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {loading ? 'Generating...' : 'Generate Reset Token'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleConfirmReset} className="flex flex-col gap-5">
              <div>
                <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.50)] block mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  required
                  className="w-full bg-[rgba(245,240,230,0.06)] border border-[rgba(245,240,230,0.10)] rounded-sm px-4 py-3 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
                />
              </div>
              <div>
                <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.50)] block mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  required
                  className="w-full bg-[rgba(245,240,230,0.06)] border border-[rgba(245,240,230,0.10)] rounded-sm px-4 py-3 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
                />
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
              {message && <p className="text-green-400 text-sm">{message}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#b8935a] text-white font-sans font-medium text-sm py-3 rounded-sm hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {loading ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          )}

          <div className="mt-6 text-center">
            <a
              href="/zavi/login"
              className="font-sans text-xs text-[rgba(245,240,230,0.40)] hover:text-[rgba(245,240,230,0.70)] transition-colors"
            >
              Back to login
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#111008]" />}>
      <ResetContent />
    </Suspense>
  );
}
