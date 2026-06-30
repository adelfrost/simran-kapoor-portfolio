import { ZaviSection, ZaviTheme } from '@/lib/zaviTypes';

interface Props {
  section: ZaviSection;
  theme: ZaviTheme;
  isEditing: boolean;
}

export default function TextImageRenderer({ section, theme }: Props) {
  const headingEl = section.elements.find(e => e.type === 'heading');
  const paragraphEls = section.elements.filter(e => e.type === 'paragraph');
  const imageEl = section.elements.find(e => e.type === 'image');
  const quoteEl = paragraphEls.find(p => p.styles.fontStyle === 'italic');

  return (
    <section style={{ background: section.background.value, paddingTop: section.padding.top, paddingBottom: section.padding.bottom }}>
      <div style={{ maxWidth: section.maxWidth || 1280, margin: '0 auto', paddingLeft: section.padding.left, paddingRight: section.padding.right }}>
        {/* Section label */}
        {paragraphEls[0] && (
          <div className="flex items-center gap-3 mb-10">
            <span className="font-mono text-[12px]" style={{ color: theme.colors.accent }}>
              {String(paragraphEls[0].content.text).split('—')[0].trim()} —
            </span>
            <span className="font-sans text-[12px] uppercase tracking-[0.25em]" style={{ color: theme.colors.textMuted }}>
              {String(paragraphEls[0].content.text).split('—')[1]?.trim() || ''}
            </span>
            <div className="flex-1 h-px" style={{ background: 'rgba(28,26,22,0.10)' }} />
          </div>
        )}

        {headingEl && (
          <h2 style={{
            fontFamily: headingEl.styles.fontFamily || theme.fonts.heading,
            fontSize: headingEl.styles.fontSize || 'clamp(2.5rem,5vw,4rem)',
            fontWeight: headingEl.styles.fontWeight || '600',
            color: headingEl.styles.color || theme.colors.text,
            marginBottom: '48px',
          }}>
            {String(headingEl.content.text)}
          </h2>
        )}

        <div className="grid grid-cols-1 md:grid-cols-[45%_55%] gap-16">
          <div>
            <div className="aspect-square max-w-[320px] rounded-sm overflow-hidden border flex items-center justify-center"
              style={{ borderColor: 'rgba(28,26,22,0.10)', background: 'rgba(28,26,22,0.04)' }}>
              {imageEl && imageEl.content.src ? (
                <img src={String(imageEl.content.src)} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="font-display italic" style={{ color: theme.colors.textMuted }}>— photo —</span>
              )}
            </div>
            {quoteEl && (
              <blockquote className="mt-8 pl-5" style={{ borderLeft: `2px solid ${theme.colors.accent}` }}>
                <p style={{ fontFamily: theme.fonts.heading, fontStyle: 'italic', fontSize: '18px', color: 'rgba(28,26,22,0.80)', lineHeight: '1.7' }}>
                  {String(quoteEl.content.text)}
                </p>
              </blockquote>
            )}
          </div>
          <div>
            <p className="font-sans text-sm leading-relaxed" style={{ color: theme.colors.textMuted }}>
              Timeline entries would appear here in the live site.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
