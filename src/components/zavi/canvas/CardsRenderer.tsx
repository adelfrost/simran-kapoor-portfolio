import { ZaviSection, ZaviTheme } from '@/lib/zaviTypes';

interface Props {
  section: ZaviSection;
  theme: ZaviTheme;
  isEditing: boolean;
}

export default function CardsRenderer({ section, theme }: Props) {
  const headingEl = section.elements.find(e => e.type === 'heading');
  const paragraphs = section.elements.filter(e => e.type === 'paragraph');

  const mockProjects = [
    { title: 'Formula 1 Qatar Grand Prix', period: '2021 & 2023', desc: 'Marketing and partnership activation lead.', tags: ['Sports Marketing', 'Event Marketing'] },
    { title: 'PSG Partnership', period: '2021–Present', desc: 'LED stadium activations, player image campaigns.', tags: ['Sports Sponsorship'] },
    { title: 'David Beckham Campaign', period: '2021–2022', desc: 'First ambassador stopover campaign.', tags: ['Ambassador Campaign'] },
  ];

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
          <h2 style={{ fontFamily: theme.fonts.heading, fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: '600', color: theme.colors.text, marginBottom: '32px' }}>
            {String(headingEl.content.text)}
          </h2>
        )}

        {/* Featured */}
        <div className="rounded-sm p-10 mb-8 relative overflow-hidden" style={{ background: theme.colors.dark }}>
          <div className="flex flex-wrap gap-2 mb-4">
            {mockProjects[0].tags.map(t => (
              <span key={t} className="font-sans text-[10px] tracking-wider uppercase bg-white/5 px-3 py-1 rounded-full" style={{ color: 'rgba(184,147,90,0.70)' }}>{t}</span>
            ))}
          </div>
          <h3 style={{ fontFamily: theme.fonts.heading, fontWeight: '700', fontSize: '1.75rem', color: '#f5f0e6' }}>{mockProjects[0].title}</h3>
          <p className="font-sans text-sm mt-2 max-w-xl" style={{ color: 'rgba(245,240,230,0.60)' }}>{mockProjects[0].desc}</p>
          <div className="flex items-end justify-between mt-8">
            <span className="font-mono text-[12px]" style={{ color: theme.colors.accent }}>{mockProjects[0].period}</span>
            <span style={{ fontFamily: theme.fonts.heading, fontWeight: '700', fontSize: '6rem', lineHeight: '1', color: 'rgba(255,255,255,0.04)' }}>01</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockProjects.slice(1).map((p, i) => (
            <div key={i} className="rounded-sm p-7 transition-colors" style={{ border: '1px solid rgba(28,26,22,0.10)', background: 'rgba(28,26,22,0.04)' }}>
              <div className="flex flex-wrap gap-2 mb-3">
                {p.tags.map(t => <span key={t} className="font-sans text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-full" style={{ color: 'rgba(184,147,90,0.70)', background: 'rgba(184,147,90,0.08)' }}>{t}</span>)}
              </div>
              <h3 style={{ fontFamily: theme.fonts.heading, fontWeight: '600', fontSize: '1.25rem', color: theme.colors.text, marginTop: '8px' }}>{p.title}</h3>
              <p className="font-sans text-sm mt-2 leading-relaxed" style={{ color: theme.colors.textMuted }}>{p.desc}</p>
              <div className="flex items-end justify-between mt-6">
                <span className="font-mono text-[12px]" style={{ color: theme.colors.accent }}>{p.period}</span>
                <span style={{ fontFamily: theme.fonts.heading, fontWeight: '700', fontSize: '4rem', lineHeight: '1', color: 'rgba(28,26,22,0.06)' }}>
                  {String(i + 2).padStart(2, '0')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
