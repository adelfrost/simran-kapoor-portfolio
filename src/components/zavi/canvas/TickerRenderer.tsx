import { ZaviSection, ZaviTheme } from '@/lib/zaviTypes';

interface Props {
  section: ZaviSection;
  theme: ZaviTheme;
  isEditing: boolean;
}

export default function TickerRenderer({ section, theme }: Props) {
  const itemsEl = section.elements.find(e => e.type === 'list-item');
  const items = itemsEl ? String(itemsEl.content.items || '').split(',') : ['Ticker item'];
  const doubled = [...items, ...items];

  return (
    <div style={{ background: section.background.value, paddingTop: section.padding.top, paddingBottom: section.padding.bottom, overflow: 'hidden' }}>
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-sans text-[12px] tracking-[0.2em] uppercase whitespace-nowrap px-6" style={{ color: 'rgba(245,240,230,0.70)' }}>
              {item.trim()}
            </span>
            <span style={{ color: theme.colors.accent }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
