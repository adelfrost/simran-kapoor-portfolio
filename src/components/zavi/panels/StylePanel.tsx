'use client';
import { ZaviSection } from '@/lib/zaviTypes';

interface Props {
  section: ZaviSection;
  onUpdateSection: (section: ZaviSection) => void;
}

export default function StylePanel({ section, onUpdateSection }: Props) {
  function updateBackground(value: string) {
    onUpdateSection({ ...section, background: { ...section.background, value } });
  }

  function updatePadding(side: 'top' | 'bottom' | 'left' | 'right', value: number) {
    onUpdateSection({ ...section, padding: { ...section.padding, [side]: value } });
  }

  function updateMaxWidth(value: number) {
    onUpdateSection({ ...section, maxWidth: value });
  }

  return (
    <div className="p-4 flex flex-col gap-5">
      {/* Background */}
      <div>
        <div className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.40)] mb-3">
          Background
        </div>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={section.background.type === 'color' ? section.background.value : '#f5f0e6'}
            onChange={e => updateBackground(e.target.value)}
            className="w-10 h-10 rounded-sm border border-white/10 cursor-pointer bg-transparent"
          />
          <input
            type="text"
            value={section.background.value}
            onChange={e => updateBackground(e.target.value)}
            className="flex-1 bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-mono text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
          />
        </div>
      </div>

      {/* Padding */}
      <div>
        <div className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.40)] mb-3">
          Padding (px)
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(['top', 'bottom', 'left', 'right'] as const).map(side => (
            <div key={side}>
              <label className="font-sans text-[10px] text-[rgba(245,240,230,0.30)] block mb-1 capitalize">{side}</label>
              <input
                type="number"
                value={section.padding[side]}
                onChange={e => updatePadding(side, parseInt(e.target.value) || 0)}
                className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-2 py-1.5 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Max width */}
      <div>
        <div className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.40)] mb-3">
          Max Width (0 = full)
        </div>
        <input
          type="number"
          value={section.maxWidth}
          onChange={e => updateMaxWidth(parseInt(e.target.value) || 0)}
          className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
        />
      </div>
    </div>
  );
}
