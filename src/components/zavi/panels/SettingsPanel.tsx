'use client';
import { ZaviSection } from '@/lib/zaviTypes';

interface Props {
  section: ZaviSection;
  onUpdateSection: (section: ZaviSection) => void;
}

export default function SettingsPanel({ section, onUpdateSection }: Props) {
  return (
    <div className="p-4 flex flex-col gap-5">
      {/* Section ID */}
      <div>
        <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.40)] block mb-2">
          Section ID (anchor)
        </label>
        <input
          type="text"
          value={section.id}
          readOnly
          className="w-full bg-[rgba(245,240,230,0.04)] border border-white/[0.06] rounded-sm px-3 py-2 text-[rgba(245,240,230,0.40)] font-mono text-sm cursor-not-allowed"
        />
        <p className="font-sans text-[10px] text-[rgba(245,240,230,0.30)] mt-1">
          Link to this section with #{section.id}
        </p>
      </div>

      {/* Visibility */}
      <div>
        <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.40)] block mb-3">
          Visibility
        </label>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onUpdateSection({ ...section, visible: true })}
            className={`flex-1 py-2 rounded-sm font-sans text-[12px] transition-colors ${
              section.visible
                ? 'bg-[#b8935a] text-white'
                : 'bg-[rgba(245,240,230,0.06)] text-[rgba(245,240,230,0.50)] hover:text-[#f5f0e6]'
            }`}
          >
            Visible
          </button>
          <button
            onClick={() => onUpdateSection({ ...section, visible: false })}
            className={`flex-1 py-2 rounded-sm font-sans text-[12px] transition-colors ${
              !section.visible
                ? 'bg-[rgba(200,80,80,0.6)] text-white'
                : 'bg-[rgba(245,240,230,0.06)] text-[rgba(245,240,230,0.50)] hover:text-[#f5f0e6]'
            }`}
          >
            Hidden
          </button>
        </div>
      </div>

      {/* Section type info */}
      <div>
        <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.40)] block mb-2">
          Section Type
        </label>
        <div className="bg-[rgba(245,240,230,0.04)] border border-white/[0.06] rounded-sm px-3 py-2">
          <span className="font-sans text-sm text-[rgba(245,240,230,0.60)] capitalize">{section.type}</span>
        </div>
      </div>

      {/* Element count */}
      <div>
        <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.40)] block mb-2">
          Elements
        </label>
        <div className="bg-[rgba(245,240,230,0.04)] border border-white/[0.06] rounded-sm px-3 py-2">
          <span className="font-sans text-sm text-[rgba(245,240,230,0.60)]">{section.elements.length} element{section.elements.length !== 1 ? 's' : ''}</span>
        </div>
      </div>
    </div>
  );
}
