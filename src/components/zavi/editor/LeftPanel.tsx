'use client';
import { useState } from 'react';
import { ZaviPage, ZaviSection } from '@/lib/zaviTypes';

interface LeftPanelProps {
  pages: ZaviPage[];
  currentPage: ZaviPage;
  selectedSectionId: string | null;
  onPageChange: (pageId: string) => void;
  onSelectSection: (id: string) => void;
  onToggleSectionVisibility: (sectionId: string) => void;
  onDeleteSection: (sectionId: string) => void;
  onAddPage: () => void;
  onAddSection: () => void;
  onReorderSections: (sections: ZaviSection[]) => void;
}

type Tab = 'pages' | 'sections' | 'elements';

const ELEMENT_TYPES = [
  { type: 'heading', label: 'Heading', icon: 'H' },
  { type: 'paragraph', label: 'Paragraph', icon: '¶' },
  { type: 'image', label: 'Image', icon: '🖼' },
  { type: 'button', label: 'Button', icon: '⬒' },
  { type: 'video', label: 'Video Embed', icon: '▶' },
  { type: 'divider', label: 'Divider', icon: '—' },
  { type: 'spacer', label: 'Spacer', icon: '⬜' },
  { type: 'form', label: 'Form', icon: '☑' },
  { type: 'embed', label: 'Embed', icon: '<>' },
  { type: 'raw-html', label: 'Raw HTML', icon: '{}' },
];

export default function LeftPanel({
  pages,
  currentPage,
  selectedSectionId,
  onPageChange,
  onSelectSection,
  onToggleSectionVisibility,
  onDeleteSection,
  onAddPage,
  onAddSection,
}: LeftPanelProps) {
  const [tab, setTab] = useState<Tab>('sections');

  return (
    <div className="w-[280px] bg-[#1a1a1a] border-r border-white/[0.05] flex flex-col flex-shrink-0 overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-white/[0.05]">
        {(['pages', 'sections', 'elements'] as Tab[]).map(t => (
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

      <div className="flex-1 overflow-y-auto">
        {/* Pages tab */}
        {tab === 'pages' && (
          <div className="p-3">
            <div className="flex flex-col gap-1">
              {pages.map(page => (
                <button
                  key={page.id}
                  onClick={() => onPageChange(page.id)}
                  className={`text-left px-3 py-2.5 rounded-sm transition-colors ${
                    page.id === currentPage.id
                      ? 'bg-[rgba(184,147,90,0.15)] text-[#f5f0e6]'
                      : 'text-[rgba(245,240,230,0.60)] hover:bg-[rgba(245,240,230,0.04)] hover:text-[#f5f0e6]'
                  }`}
                >
                  <div className="font-sans text-[13px] font-medium">{page.name}</div>
                  <div className="font-sans text-[11px] text-[rgba(245,240,230,0.40)] mt-0.5">{page.slug}</div>
                </button>
              ))}
            </div>
            <button
              onClick={onAddPage}
              className="w-full mt-4 border border-dashed border-white/20 text-[rgba(245,240,230,0.40)] hover:text-[#b8935a] hover:border-[#b8935a] font-sans text-[12px] py-2 rounded-sm transition-colors"
            >
              + Add Page
            </button>
          </div>
        )}

        {/* Sections tab */}
        {tab === 'sections' && (
          <div className="p-3">
            <div className="flex flex-col gap-1">
              {currentPage.sections.map(section => (
                <div
                  key={section.id}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-sm cursor-pointer transition-colors group ${
                    selectedSectionId === section.id
                      ? 'bg-[rgba(184,147,90,0.15)]'
                      : 'hover:bg-[rgba(245,240,230,0.04)]'
                  }`}
                  onClick={() => onSelectSection(section.id)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-sans text-[12px] font-medium text-[#f5f0e6] truncate">{section.label}</div>
                    <div className="font-sans text-[10px] text-[rgba(245,240,230,0.40)] mt-0.5 truncate capitalize">{section.type}</div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={e => { e.stopPropagation(); onToggleSectionVisibility(section.id); }}
                      className="text-[rgba(245,240,230,0.40)] hover:text-[#f5f0e6] text-xs p-1"
                      title={section.visible ? 'Hide section' : 'Show section'}
                    >
                      {section.visible ? '👁' : '🚫'}
                    </button>
                    <button
                      onClick={e => { e.stopPropagation(); onDeleteSection(section.id); }}
                      className="text-red-500/40 hover:text-red-400 text-xs p-1"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {currentPage.sections.length === 0 && (
              <p className="font-sans text-[12px] text-[rgba(245,240,230,0.30)] px-3 py-4 text-center">
                No sections yet
              </p>
            )}

            <button
              onClick={onAddSection}
              className="w-full mt-4 border border-dashed border-white/20 text-[rgba(245,240,230,0.40)] hover:text-[#b8935a] hover:border-[#b8935a] font-sans text-[12px] py-2 rounded-sm transition-colors"
            >
              + Add Section
            </button>
          </div>
        )}

        {/* Elements tab */}
        {tab === 'elements' && (
          <div className="p-3">
            <p className="font-sans text-[11px] text-[rgba(245,240,230,0.30)] mb-3 leading-relaxed px-1">
              Drag elements onto sections or double-click to add to selected section.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {ELEMENT_TYPES.map(el => (
                <div
                  key={el.type}
                  draggable
                  className="flex flex-col items-center gap-1.5 p-3 border border-white/[0.06] rounded-sm cursor-grab hover:border-[#b8935a] hover:bg-[rgba(184,147,90,0.05)] transition-all text-center"
                  title={`Drag to add ${el.label}`}
                >
                  <span className="text-[rgba(245,240,230,0.50)] text-base">{el.icon}</span>
                  <span className="font-sans text-[11px] text-[rgba(245,240,230,0.60)]">{el.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
