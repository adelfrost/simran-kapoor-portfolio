'use client';
import { useState } from 'react';
import { ZaviSection } from '@/lib/zaviTypes';
import ContentPanel from '../panels/ContentPanel';
import StylePanel from '../panels/StylePanel';
import SettingsPanel from '../panels/SettingsPanel';

type PanelTab = 'content' | 'style' | 'settings';

interface RightPanelProps {
  section: ZaviSection | null;
  onUpdateSection: (section: ZaviSection) => void;
  onClose: () => void;
}

export default function RightPanel({ section, onUpdateSection, onClose }: RightPanelProps) {
  const [tab, setTab] = useState<PanelTab>('content');

  if (!section) {
    return (
      <div className="w-[320px] bg-[#1a1a1a] border-l border-white/[0.05] flex items-center justify-center flex-shrink-0">
        <div className="text-center px-6">
          <p className="font-sans text-[12px] text-[rgba(245,240,230,0.30)] leading-relaxed">
            Click any section in the canvas to edit its content, styles, and settings.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[320px] bg-[#1a1a1a] border-l border-white/[0.05] flex flex-col flex-shrink-0">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.05]">
        <span className="font-sans font-medium text-[13px] text-[#f5f0e6] truncate">
          Edit: {section.label}
        </span>
        <button
          onClick={onClose}
          className="text-[rgba(245,240,230,0.40)] hover:text-[#f5f0e6] transition-colors text-lg ml-2 flex-shrink-0"
        >
          ×
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/[0.05]">
        {(['content', 'style', 'settings'] as PanelTab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 font-sans text-[11px] uppercase tracking-[0.1em] py-3 transition-colors ${
              tab === t
                ? 'text-[#b8935a] border-b border-[#b8935a]'
                : 'text-[rgba(245,240,230,0.40)] hover:text-[rgba(245,240,230,0.70)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Panel content */}
      <div className="flex-1 overflow-y-auto">
        {tab === 'content' && <ContentPanel section={section} onUpdateSection={onUpdateSection} />}
        {tab === 'style' && <StylePanel section={section} onUpdateSection={onUpdateSection} />}
        {tab === 'settings' && <SettingsPanel section={section} onUpdateSection={onUpdateSection} />}
      </div>
    </div>
  );
}
