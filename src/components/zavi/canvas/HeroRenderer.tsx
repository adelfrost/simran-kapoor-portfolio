import { ZaviSection, ZaviTheme } from '@/lib/zaviTypes';

interface Props {
  section: ZaviSection;
  theme: ZaviTheme;
  isEditing: boolean;
}

export default function HeroRenderer({ section, theme }: Props) {
  const statEls = section.elements.filter(e => e.type === 'stat');
  const headings = section.elements.filter(e => e.type === 'heading');
  const paragraphs = section.elements.filter(e => e.type === 'paragraph');
  const imageEl = section.elements.find(e => e.type === 'image');
  const tagsEl = paragraphs[0];
  const descEl = paragraphs[1];

  return (
    <section
      style={{
        background: section.background.value,
        paddingTop: section.padding.top,
        paddingBottom: section.padding.bottom,
        paddingLeft: section.padding.left,
        paddingRight: section.padding.right,
      }}
    >
      <div style={{ maxWidth: section.maxWidth || 1280, margin: '0 auto' }} className="grid grid-cols-1 md:grid-cols-[55%_45%] gap-10 items-start">
        <div>
          {/* Stats */}
          {statEls.length > 0 && (
            <div className="flex gap-12 mb-10">
              {statEls.map(stat => (
                <div key={stat.id}>
                  <div className="font-display font-bold text-[4rem] leading-none" style={{ color: theme.colors.text }}>
                    {String(stat.content.value)}
                  </div>
                  <div className="font-sans text-[10px] uppercase tracking-[0.2em] mt-1" style={{ color: theme.colors.textMuted }}>
                    {String(stat.content.label)}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Headings */}
          {headings.map((h, i) => (
            <div
              key={h.id}
              style={{
                fontFamily: h.styles.fontFamily || theme.fonts.heading,
                fontSize: h.styles.fontSize || 'clamp(3.5rem,8vw,7.5rem)',
                fontWeight: h.styles.fontWeight || '700',
                fontStyle: h.styles.fontStyle || 'normal',
                color: h.styles.color || theme.colors.text,
                lineHeight: h.styles.lineHeight || '0.92',
                letterSpacing: h.styles.letterSpacing || '-0.02em',
              }}
            >
              {String(h.content.text)}
            </div>
          ))}

          {tagsEl && (
            <p className="font-sans text-[12px] mt-8" style={{ color: theme.colors.textMuted }}>
              {String(tagsEl.content.text)}
            </p>
          )}
          {descEl && (
            <p className="font-sans text-[14px] font-light mt-4 leading-relaxed max-w-sm" style={{ color: theme.colors.textMuted }}>
              {String(descEl.content.text)}
            </p>
          )}
        </div>

        {/* Image */}
        <div className="flex justify-end relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: theme.colors.accent }} />
          </div>
          <div
            className="relative w-80 h-80 rounded-full flex items-center justify-center overflow-hidden"
            style={{ border: '2px solid rgba(28,26,22,0.15)', background: 'rgba(28,26,22,0.04)' }}
          >
            {imageEl && imageEl.content.src ? (
              <img src={String(imageEl.content.src)} alt={String(imageEl.content.alt || '')} className="w-full h-full object-cover" />
            ) : (
              <span className="font-display italic" style={{ color: theme.colors.textMuted }}>— photo —</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
