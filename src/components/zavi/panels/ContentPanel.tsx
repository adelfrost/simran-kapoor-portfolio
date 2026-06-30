'use client';
import { ZaviSection, ZaviElement } from '@/lib/zaviTypes';

interface Props {
  section: ZaviSection;
  onUpdateSection: (section: ZaviSection) => void;
}

export default function ContentPanel({ section, onUpdateSection }: Props) {
  function updateElement(elementId: string, content: Record<string, string | number | boolean>) {
    const elements = section.elements.map(el =>
      el.id === elementId ? { ...el, content: { ...el.content, ...content } } : el
    );
    onUpdateSection({ ...section, elements });
  }

  function updateSectionLabel(label: string) {
    onUpdateSection({ ...section, label });
  }

  return (
    <div className="p-4 flex flex-col gap-4">
      <div>
        <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[rgba(245,240,230,0.40)] block mb-2">
          Section Label
        </label>
        <input
          type="text"
          value={section.label}
          onChange={e => updateSectionLabel(e.target.value)}
          className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
        />
      </div>

      {section.elements.map(el => (
        <ElementEditor key={el.id} element={el} onUpdate={content => updateElement(el.id, content)} />
      ))}

      {section.elements.length === 0 && (
        <p className="font-sans text-[12px] text-[rgba(245,240,230,0.30)] text-center py-4">
          No elements in this section.
        </p>
      )}
    </div>
  );
}

function ElementEditor({
  element,
  onUpdate,
}: {
  element: ZaviElement;
  onUpdate: (content: Record<string, string | number | boolean>) => void;
}) {
  const typeLabel = element.type.charAt(0).toUpperCase() + element.type.slice(1);

  return (
    <div className="border border-white/[0.06] rounded-sm p-3">
      <div className="font-sans text-[11px] uppercase tracking-[0.1em] text-[rgba(245,240,230,0.40)] mb-3">
        {typeLabel}
      </div>

      {/* Text-based elements */}
      {(element.type === 'heading' || element.type === 'paragraph') && (
        <div>
          <label className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] block mb-1">Text</label>
          <textarea
            value={String(element.content.text || '')}
            onChange={e => onUpdate({ text: e.target.value })}
            rows={3}
            className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors resize-none"
          />
        </div>
      )}

      {element.type === 'heading' && (
        <div className="mt-2">
          <label className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] block mb-1">Level</label>
          <select
            value={String(element.content.level || '2')}
            onChange={e => onUpdate({ level: e.target.value })}
            className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a]"
          >
            {['1', '2', '3', '4', '5', '6'].map(l => (
              <option key={l} value={l} style={{ background: '#1a1a1a' }}>H{l}</option>
            ))}
          </select>
        </div>
      )}

      {element.type === 'image' && (
        <>
          <div>
            <label className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] block mb-1">Image URL</label>
            <input
              type="text"
              value={String(element.content.src || '')}
              onChange={e => onUpdate({ src: e.target.value })}
              placeholder="https://..."
              className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
            />
          </div>
          <div className="mt-2">
            <label className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] block mb-1">Alt text</label>
            <input
              type="text"
              value={String(element.content.alt || '')}
              onChange={e => onUpdate({ alt: e.target.value })}
              className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
            />
          </div>
        </>
      )}

      {element.type === 'button' && (
        <>
          <div>
            <label className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] block mb-1">Button text</label>
            <input
              type="text"
              value={String(element.content.text || '')}
              onChange={e => onUpdate({ text: e.target.value })}
              className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
            />
          </div>
          <div className="mt-2">
            <label className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] block mb-1">Link URL</label>
            <input
              type="text"
              value={String(element.content.href || '')}
              onChange={e => onUpdate({ href: e.target.value })}
              className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
            />
          </div>
          <div className="mt-2 flex items-center gap-2">
            <input
              type="checkbox"
              id={`newTab-${element.id}`}
              checked={Boolean(element.content.newTab)}
              onChange={e => onUpdate({ newTab: e.target.checked })}
              className="accent-[#b8935a]"
            />
            <label htmlFor={`newTab-${element.id}`} className="font-sans text-[12px] text-[rgba(245,240,230,0.50)]">
              Open in new tab
            </label>
          </div>
        </>
      )}

      {element.type === 'stat' && (
        <>
          <div>
            <label className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] block mb-1">Value</label>
            <input
              type="text"
              value={String(element.content.value || '')}
              onChange={e => onUpdate({ value: e.target.value })}
              placeholder="8+"
              className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
            />
          </div>
          <div className="mt-2">
            <label className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] block mb-1">Label</label>
            <input
              type="text"
              value={String(element.content.label || '')}
              onChange={e => onUpdate({ label: e.target.value })}
              className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
            />
          </div>
        </>
      )}

      {element.type === 'list-item' && (
        <div>
          <label className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] block mb-1">
            Items (comma-separated)
          </label>
          <textarea
            value={String(element.content.items || '')}
            onChange={e => onUpdate({ items: e.target.value })}
            rows={5}
            className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors resize-none"
          />
        </div>
      )}

      {element.type === 'raw-html' && (
        <div>
          <label className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] block mb-1">HTML</label>
          <textarea
            value={String(element.content.html || '')}
            onChange={e => onUpdate({ html: e.target.value })}
            rows={8}
            className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-mono text-xs focus:outline-none focus:border-[#b8935a] transition-colors resize-none"
          />
        </div>
      )}

      {element.type === 'embed' && (
        <div>
          <label className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] block mb-1">Embed URL</label>
          <input
            type="text"
            value={String(element.content.url || '')}
            onChange={e => onUpdate({ url: e.target.value })}
            placeholder="https://youtube.com/embed/..."
            className="w-full bg-[rgba(245,240,230,0.06)] border border-white/[0.08] rounded-sm px-3 py-2 text-[#f5f0e6] font-sans text-sm focus:outline-none focus:border-[#b8935a] transition-colors"
          />
        </div>
      )}
    </div>
  );
}
