"use client";

import { FormEvent, useState } from "react";

interface Props {
  initial: { username: string; name: string; email: string; role: "admin" | "editor" };
}

export default function AccountClient({ initial }: Props) {
  const [username, setUsername] = useState(initial.username);
  const [name, setName] = useState(initial.name);
  const [email, setEmail] = useState(initial.email);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/zavi/account", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          name,
          email,
          currentPassword: currentPassword || undefined,
          newPassword: newPassword || undefined,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setMsg({ type: "err", text: data.error || "Update failed" });
      } else {
        setMsg({ type: "ok", text: "Account updated. Sign out and back in to refresh your name across the app." });
        setCurrentPassword("");
        setNewPassword("");
      }
    } catch {
      setMsg({ type: "err", text: "Network error" });
    } finally {
      setSaving(false);
    }
  }

  const inputCls =
    "w-full bg-[#15130f] border border-[#2a2620] rounded-lg px-3.5 py-2.5 text-[#ece7dd] text-sm placeholder-[#5c564b] focus:outline-none focus:border-[#c9a25e] focus:ring-1 focus:ring-[#c9a25e]/40 transition-colors";
  const labelCls = "block mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b9b0a0]";

  return (
    <div className="zavi-root min-h-screen bg-[#0f0e0c] text-[#ece7dd]" style={{ fontFamily: "Figtree, system-ui, sans-serif" }}>
      <header className="border-b border-[#1f1c17] px-6 py-4 md:px-8">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <a href="/zavi/dashboard" className="text-[12px] text-[#9a9182] hover:text-[#ece7dd] transition-colors">
            ← Dashboard
          </a>
          <span className="text-[12px] text-[#7d766a] capitalize">{initial.role}</span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-12 md:px-8">
        <h1 className="font-serif text-3xl text-[#ece7dd]">My Account</h1>
        <p className="mt-1 text-sm text-[#9a9182]">Update your name, email and password.</p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
          <div className="rounded-xl border border-[#231f19] bg-[#13110d] p-5">
            <h2 className="mb-4 text-sm font-semibold text-[#c9a25e]">Profile</h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className={labelCls}>Username</label>
                <input className={inputCls} value={username} onChange={(e) => setUsername(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Name</label>
                <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Email</label>
                <input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#231f19] bg-[#13110d] p-5">
            <h2 className="mb-1 text-sm font-semibold text-[#c9a25e]">Change password</h2>
            <p className="mb-4 text-[12px] text-[#7d766a]">Leave blank to keep your current password.</p>
            <div className="flex flex-col gap-4">
              <div>
                <label className={labelCls}>Current password</label>
                <input className={inputCls} type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} autoComplete="current-password" />
              </div>
              <div>
                <label className={labelCls}>New password</label>
                <input className={inputCls} type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} autoComplete="new-password" />
              </div>
            </div>
          </div>

          {msg && (
            <p className={`text-sm ${msg.type === "ok" ? "text-green-400" : "text-red-400"}`}>{msg.text}</p>
          )}

          <div>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[#c9a25e] px-5 py-2.5 text-[13px] font-semibold text-[#15130f] transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {saving ? "Saving…" : "Save changes"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
