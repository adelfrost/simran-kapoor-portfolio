'use client';
import { useState } from 'react';
import { ZaviPage } from '@/lib/zaviTypes';

type Device = 'desktop' | 'tablet' | 'mobile';

interface TopBarProps {
  siteName: string;
  siteId: string;
  pages: ZaviPage[];
  currentPageId: string;
  device: Device;
  saved: boolean;
  saving: boolean;
  onPageChange: (pageId: string) => void;
  onDeviceChange: (device: Device) => void;
  onSave: () => void;
  onUndo: () => void;
  onRedo: () => void;
}

export default function TopBar({
  siteName,
  siteId,
  pages,
  currentPageId,
  device,
  saved,
  saving,
  onPageChange,
  onDeviceChange,
  onSave,
  onUndo,
  onRedo,
}: TopBarProps) {
  return (
    <div className="h-14 bg-[#111008] border-b border-white/[0.05] flex items-center px-4 gap-4 flex-shrink-0 z-30">
      {/* Left */}
      <div className="flex items-center gap-4 min-w-0">
        <a href="/zavi/dashboard" className="font-sans text-[12px] text-[rgba(245,240,230,0.50)] hover:text-[#f5f0e6] transition-colors whitespace-nowrap">
          ← Dashboard
        </a>
        <span className="text-white/20">|</span>
        <span className="font-sans font-medium text-[13px] text-[#f5f0e6] truncate max-w-[180px]">{siteName}</span>
        <select
          value={currentPageId}
          onChange={e => onPageChange(e.target.value)}
          className="bg-[rgba(245,240,230,0.08)] border border-white/10 rounded-sm px-3 py-1 text-[#f5f0e6] font-sans text-[12px] focus:outline-none focus:border-[#b8935a]"
        >
          {pages.map(p => (
            <option key={p.id} value={p.id} style={{ background: '#1a1a1a' }}>
              {p.name} ({p.slug})
            </option>
          ))}
        </select>
      </div>

      {/* Center — device toggle */}
      <div className="flex-1 flex justify-center">
        <div className="flex bg-[rgba(245,240,230,0.06)] rounded-sm overflow-hidden">
          {(['desktop', 'tablet', 'mobile'] as Device[]).map(d => (
            <button
              key={d}
              onClick={() => onDeviceChange(d)}
              className={`font-sans text-[11px] px-4 py-2 transition-colors capitalize ${
                device === d
                  ? 'bg-[#b8935a] text-white'
                  : 'text-[rgba(245,240,230,0.50)] hover:text-[#f5f0e6]'
              }`}
            >
              {d === 'desktop' ? 'Desktop' : d === 'tablet' ? 'Tablet 768' : 'Mobile 375'}
            </button>
          ))}
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Save indicator */}
        <span className={`w-2 h-2 rounded-full ${saving ? 'bg-orange-400 animate-pulse' : saved ? 'bg-green-400' : 'bg-orange-400'}`} />

        <button
          onClick={onUndo}
          title="Undo"
          className="font-sans text-[12px] text-[rgba(245,240,230,0.50)] hover:text-[#f5f0e6] px-2 py-1 transition-colors"
        >
          ↩ Undo
        </button>
        <button
          onClick={onRedo}
          title="Redo"
          className="font-sans text-[12px] text-[rgba(245,240,230,0.50)] hover:text-[#f5f0e6] px-2 py-1 transition-colors"
        >
          ↪ Redo
        </button>
        <a
          href={`/${siteId !== 'diana' ? `#` : ''}`}
          target="_blank"
          className="font-sans text-[12px] text-[rgba(245,240,230,0.50)] hover:text-[#f5f0e6] px-3 py-1.5 border border-white/10 rounded-sm transition-colors"
        >
          Preview ↗
        </a>
        <a
          href={`/api/zavi/export/${siteId}`}
          className="font-sans text-[12px] text-[rgba(245,240,230,0.50)] hover:text-[#f5f0e6] px-3 py-1.5 border border-white/10 rounded-sm transition-colors"
        >
          Export HTML
        </a>
        <button
          onClick={onSave}
          disabled={saving}
          className="bg-[#b8935a] text-white font-sans text-[12px] font-medium px-4 py-1.5 rounded-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
}
