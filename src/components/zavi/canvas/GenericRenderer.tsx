import { ZaviSection, ZaviTheme } from '@/lib/zaviTypes';

interface Props {
  section: ZaviSection;
  theme: ZaviTheme;
  isEditing: boolean;
}

export default function GenericRenderer({ section, theme }: Props) {
  const headingEl = section.elements.find(e => e.type === 'heading');
  const paragraphEls = section.elements.filter(e => e.type === 'paragraph');
  const buttonEl = section.elements.find(e => e.type === 'button');
  const embedEl = section.elements.find(e => e.type === 'embed');
  const rawHtmlEl = section.elements.find(e => e.type === 'raw-html');

  return (
    <section style={{
      background: section.background.value,
      paddingTop: section.padding.top,
      paddingBottom: section.padding.bottom,
    }}>
      <div style={{
        maxWidth: section.maxWidth ? `${section.maxWidth}px` : '100%',
        margin: '0 auto',
        paddingLeft: section.padding.left,
        paddingRight: section.padding.right,
        textAlign: 'center',
      }}>
        {section.type === 'divider' && (
          <hr style={{ border: 'none', borderTop: '1px solid rgba(28,26,22,0.10)', margin: '0 auto', width: '100%' }} />
        )}

        {section.type === 'cta' && (
          <>
            {headingEl && (
              <h2 style={{ fontFamily: theme.fonts.heading, fontSize: '3rem', fontWeight: '600', color: theme.colors.text, marginBottom: '16px' }}>
                {String(headingEl.content.text)}
              </h2>
            )}
            {paragraphEls[0] && (
              <p className="font-sans text-base leading-relaxed mb-8" style={{ color: theme.colors.textMuted }}>
                {String(paragraphEls[0].content.text)}
              </p>
            )}
            {buttonEl && (
              <a
                href={String(buttonEl.content.href || '#')}
                className="inline-block font-sans font-medium px-8 py-3 rounded-full"
                style={{ background: theme.colors.accent, color: 'white', textDecoration: 'none' }}
              >
                {String(buttonEl.content.text || 'Click Here')}
              </a>
            )}
          </>
        )}

        {section.type === 'embed' && embedEl && (
          <div className="aspect-video w-full max-w-4xl mx-auto rounded-sm overflow-hidden bg-black">
            <iframe
              src={String(embedEl.content.url || '')}
              className="w-full h-full"
              allowFullScreen
              title="Embedded content"
            />
          </div>
        )}

        {section.type === 'custom-html' && rawHtmlEl && (
          <div dangerouslySetInnerHTML={{ __html: String(rawHtmlEl.content.html || '') }} />
        )}

        {section.type === 'gallery' && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {section.elements.filter(e => e.type === 'image').map((img, i) => (
              <div key={i} className="aspect-square rounded-sm overflow-hidden" style={{ background: 'rgba(28,26,22,0.04)', border: '1px solid rgba(28,26,22,0.10)' }}>
                {img.content.src ? (
                  <img src={String(img.content.src)} alt={String(img.content.alt || '')} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-display italic" style={{ color: theme.colors.textMuted }}>
                    — image —
                  </div>
                )}
              </div>
            ))}
            {section.elements.filter(e => e.type === 'image').length === 0 && (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-sm flex items-center justify-center font-display italic text-sm" style={{ background: 'rgba(28,26,22,0.04)', border: '1px solid rgba(28,26,22,0.10)', color: theme.colors.textMuted }}>
                  — image —
                </div>
              ))
            )}
          </div>
        )}

        {!['divider', 'cta', 'embed', 'custom-html', 'gallery'].includes(section.type) && (
          <div className="py-8">
            {headingEl && (
              <h2 style={{ fontFamily: theme.fonts.heading, fontSize: '2rem', fontWeight: '600', color: theme.colors.text, marginBottom: '16px' }}>
                {String(headingEl.content.text)}
              </h2>
            )}
            {paragraphEls.map(p => (
              <p key={p.id} className="font-sans text-base leading-relaxed" style={{ color: theme.colors.textMuted }}>
                {String(p.content.text)}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
