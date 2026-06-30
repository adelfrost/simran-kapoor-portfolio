import { ZaviSection, ZaviTheme } from '@/lib/zaviTypes';

interface Props {
  section: ZaviSection;
  theme: ZaviTheme;
  isEditing: boolean;
}

export default function ContactRenderer({ section, theme }: Props) {
  const quoteEl = section.elements.find(e => e.id === 'el_con_quote');
  const emailEl = section.elements.find(e => e.id === 'el_con_email');
  const phoneEl = section.elements.find(e => e.id === 'el_con_phone');
  const locEl = section.elements.find(e => e.id === 'el_con_location');
  const availEl = section.elements.find(e => e.id === 'el_con_avail');
  const tagsEl = section.elements.find(e => e.id === 'el_con_tags');

  return (
    <section id="contact" style={{ background: section.background.value, paddingTop: section.padding.top, paddingBottom: section.padding.bottom }}>
      <div style={{ maxWidth: section.maxWidth || 1280, margin: '0 auto', paddingLeft: section.padding.left, paddingRight: section.padding.right }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            {quoteEl && (
              <p style={{
                fontFamily: theme.fonts.heading,
                fontStyle: 'italic',
                fontWeight: '300',
                fontSize: 'clamp(1.4rem,3vw,2.2rem)',
                color: 'rgba(245,240,230,0.80)',
                lineHeight: '1.5',
                maxWidth: '480px',
              }}>
                {String(quoteEl.content.text)}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-4">
            {emailEl && (
              <a href={String(emailEl.content.href || '#')} className="font-sans text-[15px] hover:opacity-80 transition-opacity flex items-center gap-2" style={{ color: '#f5f0e6' }}>
                {String(emailEl.content.text)} ↗
              </a>
            )}
            {phoneEl && (
              <a href={String(phoneEl.content.href || '#')} className="font-sans text-[15px] hover:opacity-80 transition-opacity flex items-center gap-2" style={{ color: '#f5f0e6' }}>
                {String(phoneEl.content.text)} ↗
              </a>
            )}
            {locEl && (
              <p className="font-sans text-sm" style={{ color: 'rgba(245,240,230,0.70)' }}>
                {String(locEl.content.text)}
              </p>
            )}
            {availEl && (
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
                <span className="font-sans text-sm" style={{ color: '#f5f0e6' }}>{String(availEl.content.text)}</span>
              </div>
            )}
            {tagsEl && (
              <p className="font-sans text-[13px] tracking-wide" style={{ color: theme.colors.accent }}>
                {String(tagsEl.content.text)}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
