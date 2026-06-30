import { ZaviSection, ZaviTheme } from '@/lib/zaviTypes';

interface Props {
  section: ZaviSection;
  theme: ZaviTheme;
  isEditing: boolean;
}

export default function GridRenderer({ section, theme }: Props) {
  const headingEl = section.elements.find(e => e.type === 'heading');
  const paragraphs = section.elements.filter(e => e.type === 'paragraph');
  const cards = section.elements.filter(e => e.type === 'card');

  const mockItems = [
    { title: 'Destination Marketing', desc: 'Integrated campaigns positioning places, building aspiration and global perception' },
    { title: 'Partnerships & Sponsorships', desc: 'End-to-end strategy across sport, luxury, lifestyle from negotiation through optimization' },
    { title: 'Campaign Strategy', desc: 'Multi-channel development grounded in audience insight and cultural relevance' },
    { title: 'Creative Direction', desc: 'Visual and narrative direction for film, photography, digital including on-set production' },
    { title: 'PR & Communications', desc: 'Media strategy, press relations, reputation management and travel trade media' },
    { title: 'Content & Media', desc: 'Broadcast and editorial partnerships with global titles' },
  ];

  return (
    <section style={{ background: section.background.value, paddingTop: section.padding.top, paddingBottom: section.padding.bottom }}>
      <div style={{ maxWidth: section.maxWidth || 1280, margin: '0 auto', paddingLeft: section.padding.left, paddingRight: section.padding.right }}>
        {/* Section label */}
        {paragraphs[0] && (
          <div className="flex items-center gap-3 mb-10">
            <span className="font-mono text-[12px]" style={{ color: theme.colors.accent }}>
              {String(paragraphs[0].content.text)}
            </span>
            <div className="flex-1 h-px" style={{ background: 'rgba(28,26,22,0.10)' }} />
          </div>
        )}

        {headingEl && (
          <h2 style={{ fontFamily: theme.fonts.heading, fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: '600', color: theme.colors.text, marginBottom: '48px' }}>
            {String(headingEl.content.text)}
          </h2>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(cards.length > 0 ? cards : mockItems).map((item, i) => {
            const title = 'title' in item ? item.title : String((item as { content: { title?: string } }).content?.title || '');
            const desc = 'desc' in item ? item.desc : String((item as { content: { description?: string } }).content?.description || '');
            return (
              <div key={i} className="pt-2 pb-6 hover:px-4 rounded-sm transition-all duration-200 cursor-default group" style={{ transition: 'background 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(28,26,22,0.04)') as unknown as void}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent') as unknown as void}
              >
                <div style={{ fontFamily: theme.fonts.heading, fontWeight: '700', fontSize: '5rem', lineHeight: '1', color: 'rgba(28,26,22,0.07)' }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="font-sans font-semibold text-sm -mt-4" style={{ color: theme.colors.text }}>{title}</div>
                <p className="font-sans text-sm font-light leading-relaxed mt-2" style={{ color: theme.colors.textMuted }}>{desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
