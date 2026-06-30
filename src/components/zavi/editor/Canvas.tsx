'use client';
import { ZaviPage, ZaviSection, ZaviTheme } from '@/lib/zaviTypes';
import SectionWrapper from '../canvas/SectionWrapper';
import HeroRenderer from '../canvas/HeroRenderer';
import TickerRenderer from '../canvas/TickerRenderer';
import TextImageRenderer from '../canvas/TextImageRenderer';
import GridRenderer from '../canvas/GridRenderer';
import CardsRenderer from '../canvas/CardsRenderer';
import ListRenderer from '../canvas/ListRenderer';
import ContactRenderer from '../canvas/ContactRenderer';
import GenericRenderer from '../canvas/GenericRenderer';
import crypto from 'crypto';

interface CanvasProps {
  page: ZaviPage;
  theme: ZaviTheme;
  device: 'desktop' | 'tablet' | 'mobile';
  selectedSectionId: string | null;
  onSelectSection: (id: string | null) => void;
  onUpdatePage: (page: ZaviPage) => void;
  onAddSectionAt: (index: number) => void;
}

function renderSection(section: ZaviSection, theme: ZaviTheme) {
  switch (section.type) {
    case 'hero': return <HeroRenderer section={section} theme={theme} isEditing={true} />;
    case 'ticker': return <TickerRenderer section={section} theme={theme} isEditing={true} />;
    case 'text-image': return <TextImageRenderer section={section} theme={theme} isEditing={true} />;
    case 'grid': return <GridRenderer section={section} theme={theme} isEditing={true} />;
    case 'cards': return <CardsRenderer section={section} theme={theme} isEditing={true} />;
    case 'list': return <ListRenderer section={section} theme={theme} isEditing={true} />;
    case 'contact': return <ContactRenderer section={section} theme={theme} isEditing={true} />;
    default: return <GenericRenderer section={section} theme={theme} isEditing={true} />;
  }
}

const DEVICE_WIDTHS: Record<string, string> = {
  desktop: '100%',
  tablet: '768px',
  mobile: '375px',
};

export default function Canvas({
  page,
  theme,
  device,
  selectedSectionId,
  onSelectSection,
  onUpdatePage,
  onAddSectionAt,
}: CanvasProps) {
  function moveSection(index: number, direction: 'up' | 'down') {
    const newSections = [...page.sections];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newSections.length) return;
    [newSections[index], newSections[targetIndex]] = [newSections[targetIndex], newSections[index]];
    onUpdatePage({ ...page, sections: newSections });
  }

  function duplicateSection(index: number) {
    const section = page.sections[index];
    const duplicate: ZaviSection = {
      ...section,
      id: `sec_${Date.now()}`,
      label: `${section.label} (copy)`,
      elements: section.elements.map(el => ({ ...el, id: `el_${Date.now()}_${Math.random().toString(36).slice(2)}` })),
    };
    const newSections = [...page.sections];
    newSections.splice(index + 1, 0, duplicate);
    onUpdatePage({ ...page, sections: newSections });
  }

  function deleteSection(id: string) {
    if (!confirm('Delete this section?')) return;
    onUpdatePage({ ...page, sections: page.sections.filter(s => s.id !== id) });
    if (selectedSectionId === id) onSelectSection(null);
  }

  const canvasWidth = DEVICE_WIDTHS[device];

  return (
    <div
      className="flex-1 overflow-auto bg-[#e8e4dc] flex justify-center py-8"
      onClick={() => onSelectSection(null)}
    >
      <div
        style={{
          width: canvasWidth,
          maxWidth: canvasWidth,
          minHeight: '100vh',
          background: theme.colors.background,
          transition: 'width 0.3s ease',
        }}
        className="shadow-2xl"
      >
        {page.sections.length === 0 && (
          <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
            <p className="font-sans text-[#8c8070] text-sm">No sections yet.</p>
            <button
              onClick={e => { e.stopPropagation(); onAddSectionAt(0); }}
              className="bg-[#b8935a] text-white font-sans text-sm font-medium px-5 py-2.5 rounded-full hover:opacity-90"
            >
              + Add First Section
            </button>
          </div>
        )}

        {page.sections.map((section, index) => (
          <SectionWrapper
            key={section.id}
            section={section}
            isSelected={selectedSectionId === section.id}
            isEditing={true}
            index={index}
            totalSections={page.sections.length}
            onSelect={() => onSelectSection(section.id)}
            onMoveUp={() => moveSection(index, 'up')}
            onMoveDown={() => moveSection(index, 'down')}
            onDuplicate={() => duplicateSection(index)}
            onDelete={() => deleteSection(section.id)}
            onAddBelow={() => onAddSectionAt(index + 1)}
          >
            {renderSection(section, theme)}
          </SectionWrapper>
        ))}
      </div>
    </div>
  );
}
