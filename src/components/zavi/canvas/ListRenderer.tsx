import { ZaviSection, ZaviTheme } from '@/lib/zaviTypes';

interface Props {
  section: ZaviSection;
  theme: ZaviTheme;
  isEditing: boolean;
}

const mockPartners = {
  'Sports & Events': ['Formula 1', 'FIFA', 'PSG/UEFA', 'MotoGP', 'Geneva Motor Show', 'David Beckham'],
  'Media & Content': ['BBC', 'CNN', 'Discovery', 'Sky', 'Condé Nast', 'Wanderlust'],
};

export default function ListRenderer({ section, theme }: Props) {
  const headingEl = section.elements.find(e => e.type === 'heading');
  const paragraphs = section.elements.filter(e => e.type === 'paragraph');

  return (
    <section style={{ background: section.background.value, paddingTop: section.padding.top, paddingBottom: section.padding.bottom }}>
      <div style={{ maxWidth: section.maxWidth || 1280, margin: '0 auto', paddingLeft: section.padding.left, paddingRight: section.padding.right }}>
        <div className="border-t mb-16" style={{ borderColor: 'rgba(28,26,22,0.10)' }} />
        {paragraphs[0] && (
          <div className="flex items-center gap-3 mb-10">
            <span className="font-mono text-[12px]" style={{ color: theme.colors.accent }}>{String(paragraphs[0].content.text)}</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(28,26,22,0.10)' }} />
          </div>
        )}
        {headingEl && (
          <h2 style={{ fontFamily: theme.fonts.heading, fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: '600', color: theme.colors.text, marginBottom: '48px' }}>
            {String(headingEl.content.text)}
          </h2>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {Object.entries(mockPartners).map(([cat, partners]) => (
            <div key={cat}>
              <h3 className="font-sans font-semibold text-[11px] tracking-[0.2em] uppercase mb-6" style={{ color: theme.colors.textMuted }}>{cat.toUpperCase()}</h3>
              {partners.map(p => (
                <div key={p} className="flex justify-between items-center py-4" style={{ borderBottom: '1px solid rgba(28,26,22,0.06)' }}>
                  <span className="font-sans font-medium" style={{ color: theme.colors.text }}>{p}</span>
                  <span style={{ color: theme.colors.textMuted }}>↗</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
