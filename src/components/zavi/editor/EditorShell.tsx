'use client';
import { useState, useCallback, useRef } from 'react';
import { ZaviSite, ZaviPage, ZaviSection, ZaviSectionType } from '@/lib/zaviTypes';
import TopBar from './TopBar';
import LeftPanel from './LeftPanel';
import Canvas from './Canvas';
import RightPanel from './RightPanel';
import SectionPicker from './SectionPicker';

interface EditorShellProps {
  initialSite: ZaviSite;
}

type Device = 'desktop' | 'tablet' | 'mobile';

function createDefaultSection(type: ZaviSectionType): ZaviSection {
  const id = `sec_${Date.now()}`;
  const defaults: Record<ZaviSectionType, Partial<ZaviSection>> = {
    hero: {
      background: { type: 'color', value: '#f5f0e6' },
      padding: { top: 128, bottom: 80, left: 32, right: 32 },
      maxWidth: 1280,
      elements: [
        { id: `el_${Date.now()}_1`, type: 'heading', content: { text: 'Your Headline', level: '1' }, styles: { fontFamily: 'Cormorant Garamond', fontSize: 'clamp(3.5rem,8vw,7.5rem)', fontWeight: '700', color: '#1c1a16' } },
      ],
    },
    ticker: {
      background: { type: 'color', value: '#111008' },
      padding: { top: 16, bottom: 16, left: 0, right: 0 },
      maxWidth: 0,
      elements: [{ id: `el_${Date.now()}_1`, type: 'list-item', content: { items: 'Item One,Item Two,Item Three,Item Four' }, styles: {} }],
    },
    'text-image': {
      background: { type: 'color', value: '#f5f0e6' },
      padding: { top: 112, bottom: 112, left: 32, right: 32 },
      maxWidth: 1280,
      elements: [
        { id: `el_${Date.now()}_1`, type: 'heading', content: { text: 'Section Heading.', level: '2' }, styles: { fontFamily: 'Cormorant Garamond', fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: '600' } },
        { id: `el_${Date.now()}_2`, type: 'paragraph', content: { text: 'Add your content here.' }, styles: {} },
      ],
    },
    grid: {
      background: { type: 'color', value: '#f5f0e6' },
      padding: { top: 112, bottom: 112, left: 32, right: 32 },
      maxWidth: 1280,
      elements: [
        { id: `el_${Date.now()}_1`, type: 'heading', content: { text: 'Grid Heading.', level: '2' }, styles: { fontFamily: 'Cormorant Garamond', fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: '600' } },
      ],
    },
    cards: {
      background: { type: 'color', value: '#f5f0e6' },
      padding: { top: 112, bottom: 112, left: 32, right: 32 },
      maxWidth: 1280,
      elements: [
        { id: `el_${Date.now()}_1`, type: 'heading', content: { text: 'Cards Heading.', level: '2' }, styles: { fontFamily: 'Cormorant Garamond', fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: '600' } },
      ],
    },
    list: {
      background: { type: 'color', value: '#f5f0e6' },
      padding: { top: 112, bottom: 112, left: 32, right: 32 },
      maxWidth: 1280,
      elements: [
        { id: `el_${Date.now()}_1`, type: 'heading', content: { text: 'List Heading.', level: '2' }, styles: {} },
      ],
    },
    contact: {
      background: { type: 'color', value: '#111008' },
      padding: { top: 128, bottom: 128, left: 32, right: 32 },
      maxWidth: 1280,
      elements: [
        { id: `el_${Date.now()}_1`, type: 'paragraph', content: { text: 'Get in touch.' }, styles: { fontFamily: 'Cormorant Garamond', fontStyle: 'italic', fontSize: '2rem', color: 'rgba(245,240,230,0.80)' } },
        { id: `el_${Date.now()}_2`, type: 'paragraph', content: { text: 'email@example.com', href: 'mailto:email@example.com' }, styles: { color: '#f5f0e6' } },
      ],
    },
    cta: {
      background: { type: 'color', value: '#f5f0e6' },
      padding: { top: 80, bottom: 80, left: 32, right: 32 },
      maxWidth: 1280,
      elements: [
        { id: `el_${Date.now()}_1`, type: 'heading', content: { text: 'Ready to get started?', level: '2' }, styles: {} },
        { id: `el_${Date.now()}_2`, type: 'button', content: { text: 'Get in touch', href: '#contact' }, styles: {} },
      ],
    },
    gallery: { background: { type: 'color', value: '#f5f0e6' }, padding: { top: 80, bottom: 80, left: 32, right: 32 }, maxWidth: 1280, elements: [] },
    embed: { background: { type: 'color', value: '#f5f0e6' }, padding: { top: 80, bottom: 80, left: 32, right: 32 }, maxWidth: 1280, elements: [{ id: `el_${Date.now()}_1`, type: 'embed', content: { url: '' }, styles: {} }] },
    divider: { background: { type: 'color', value: '#f5f0e6' }, padding: { top: 32, bottom: 32, left: 32, right: 32 }, maxWidth: 1280, elements: [] },
    'custom-html': { background: { type: 'color', value: '#f5f0e6' }, padding: { top: 40, bottom: 40, left: 32, right: 32 }, maxWidth: 1280, elements: [{ id: `el_${Date.now()}_1`, type: 'raw-html', content: { html: '<p>Custom HTML here</p>' }, styles: {} }] },
  };

  const def = defaults[type] || {};
  return {
    id,
    type,
    label: type.charAt(0).toUpperCase() + type.slice(1).replace(/-/g, ' '),
    visible: true,
    background: def.background || { type: 'color', value: '#f5f0e6' },
    padding: def.padding || { top: 80, bottom: 80, left: 32, right: 32 },
    maxWidth: def.maxWidth ?? 1280,
    elements: def.elements || [],
  };
}

export default function EditorShell({ initialSite }: EditorShellProps) {
  const [site, setSite] = useState<ZaviSite>(initialSite);
  const [currentPageId, setCurrentPageId] = useState(initialSite.pages[0]?.id || '');
  const [device, setDevice] = useState<Device>('desktop');
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [saved, setSaved] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showSectionPicker, setShowSectionPicker] = useState(false);
  const [addSectionAtIndex, setAddSectionAtIndex] = useState<number>(0);
  const historyRef = useRef<ZaviSite[]>([initialSite]);
  const historyIndexRef = useRef(0);

  const currentPage = site.pages.find(p => p.id === currentPageId) || site.pages[0];
  const selectedSection = currentPage?.sections.find(s => s.id === selectedSectionId) || null;

  function pushHistory(newSite: ZaviSite) {
    const newHistory = historyRef.current.slice(0, historyIndexRef.current + 1);
    newHistory.push(newSite);
    historyRef.current = newHistory;
    historyIndexRef.current = newHistory.length - 1;
  }

  function updateSite(newSite: ZaviSite) {
    pushHistory(newSite);
    setSite(newSite);
    setSaved(false);
  }

  function updateCurrentPage(page: ZaviPage) {
    const pages = site.pages.map(p => p.id === page.id ? page : p);
    updateSite({ ...site, pages });
  }

  function updateSection(section: ZaviSection) {
    const sections = currentPage.sections.map(s => s.id === section.id ? section : s);
    updateCurrentPage({ ...currentPage, sections });
  }

  function undo() {
    if (historyIndexRef.current > 0) {
      historyIndexRef.current--;
      setSite(historyRef.current[historyIndexRef.current]);
      setSaved(false);
    }
  }

  function redo() {
    if (historyIndexRef.current < historyRef.current.length - 1) {
      historyIndexRef.current++;
      setSite(historyRef.current[historyIndexRef.current]);
      setSaved(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      await fetch(`/api/zavi/sites/${site.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(site),
      });
      setSaved(true);
    } catch {
      // ignore
    } finally {
      setSaving(false);
    }
  }

  function handleAddSectionAt(index: number) {
    setAddSectionAtIndex(index);
    setShowSectionPicker(true);
  }

  function handleSectionTypeSelected(type: ZaviSectionType) {
    const newSection = createDefaultSection(type);
    const sections = [...currentPage.sections];
    sections.splice(addSectionAtIndex, 0, newSection);
    updateCurrentPage({ ...currentPage, sections });
    setSelectedSectionId(newSection.id);
  }

  function handleToggleSectionVisibility(sectionId: string) {
    const sections = currentPage.sections.map(s =>
      s.id === sectionId ? { ...s, visible: !s.visible } : s
    );
    updateCurrentPage({ ...currentPage, sections });
  }

  function handleDeleteSection(sectionId: string) {
    if (!confirm('Delete this section?')) return;
    const sections = currentPage.sections.filter(s => s.id !== sectionId);
    updateCurrentPage({ ...currentPage, sections });
    if (selectedSectionId === sectionId) setSelectedSectionId(null);
  }

  function handleAddPage() {
    const name = prompt('Page name:');
    if (!name) return;
    const slug = prompt('Page slug (e.g. /about):');
    if (!slug) return;
    const newPage: ZaviPage = {
      id: `page_${Date.now()}`,
      name,
      slug,
      seoTitle: name,
      seoDescription: '',
      visible: true,
      sections: [],
    };
    updateSite({ ...site, pages: [...site.pages, newPage] });
    setCurrentPageId(newPage.id);
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#111008]">
      <TopBar
        siteName={site.name}
        siteId={site.id}
        pages={site.pages}
        currentPageId={currentPageId}
        device={device}
        saved={saved}
        saving={saving}
        onPageChange={setCurrentPageId}
        onDeviceChange={setDevice}
        onSave={handleSave}
        onUndo={undo}
        onRedo={redo}
      />

      <div className="flex flex-1 overflow-hidden">
        <LeftPanel
          pages={site.pages}
          currentPage={currentPage}
          selectedSectionId={selectedSectionId}
          onPageChange={setCurrentPageId}
          onSelectSection={setSelectedSectionId}
          onToggleSectionVisibility={handleToggleSectionVisibility}
          onDeleteSection={handleDeleteSection}
          onAddPage={handleAddPage}
          onAddSection={() => handleAddSectionAt(currentPage.sections.length)}
          onReorderSections={sections => updateCurrentPage({ ...currentPage, sections })}
        />

        <Canvas
          page={currentPage}
          theme={site.theme}
          device={device}
          selectedSectionId={selectedSectionId}
          onSelectSection={setSelectedSectionId}
          onUpdatePage={updateCurrentPage}
          onAddSectionAt={handleAddSectionAt}
        />

        <RightPanel
          section={selectedSection}
          onUpdateSection={updateSection}
          onClose={() => setSelectedSectionId(null)}
        />
      </div>

      {showSectionPicker && (
        <SectionPicker
          onSelect={type => { handleSectionTypeSelected(type); setShowSectionPicker(false); }}
          onClose={() => setShowSectionPicker(false)}
        />
      )}
    </div>
  );
}
