'use client';
import { ZaviSectionType } from '@/lib/zaviTypes';

interface SectionTypeInfo {
  type: ZaviSectionType;
  label: string;
  description: string;
  icon: string;
}

const SECTION_TYPES: SectionTypeInfo[] = [
  { type: 'hero', label: 'Hero', description: 'Full-screen intro with heading, stats, and image', icon: '⬛' },
  { type: 'text-image', label: 'Text + Image', description: 'Two-column text and image layout', icon: '⬜' },
  { type: 'grid', label: 'Grid', description: 'Responsive grid of numbered cards', icon: '⊞' },
  { type: 'cards', label: 'Cards', description: 'Featured card + grid of project cards', icon: '▤' },
  { type: 'list', label: 'List', description: 'Two-column list of items with arrows', icon: '≡' },
  { type: 'contact', label: 'Contact', description: 'Dark contact section with quote and details', icon: '✉' },
  { type: 'ticker', label: 'Ticker', description: 'Scrolling marquee text strip', icon: '⟷' },
  { type: 'cta', label: 'Call to Action', description: 'Centered CTA with button', icon: '◉' },
  { type: 'gallery', label: 'Gallery', description: 'Image grid or masonry layout', icon: '⊟' },
  { type: 'embed', label: 'Embed', description: 'YouTube, Vimeo, or custom iframe', icon: '▶' },
  { type: 'divider', label: 'Divider', description: 'Horizontal line separator', icon: '—' },
  { type: 'custom-html', label: 'Custom HTML', description: 'Raw HTML block', icon: '<>' },
];

interface Props {
  onSelect: (type: ZaviSectionType) => void;
  onClose: () => void;
}

export default function SectionPicker({ onSelect, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-[#1a1a1a] border border-white/[0.08] rounded-sm p-8 w-full max-w-2xl max-h-[80vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display italic text-[#b8935a] text-2xl">Add Section</h2>
          <button
            onClick={onClose}
            className="font-sans text-[rgba(245,240,230,0.50)] hover:text-[#f5f0e6] text-xl transition-colors"
          >
            ×
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {SECTION_TYPES.map(st => (
            <button
              key={st.type}
              onClick={() => { onSelect(st.type); onClose(); }}
              className="text-left p-4 rounded-sm border border-white/[0.06] hover:border-[#b8935a] hover:bg-[rgba(184,147,90,0.05)] transition-all group"
            >
              <div className="text-2xl mb-2 text-[rgba(245,240,230,0.30)] group-hover:text-[#b8935a] transition-colors">
                {st.icon}
              </div>
              <div className="font-sans font-medium text-[#f5f0e6] text-sm">{st.label}</div>
              <div className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] mt-1 leading-relaxed">{st.description}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
