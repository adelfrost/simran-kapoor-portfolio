'use client';
import { ZaviSection } from '@/lib/zaviTypes';

interface SectionWrapperProps {
  section: ZaviSection;
  isSelected: boolean;
  isEditing: boolean;
  index: number;
  totalSections: number;
  onSelect: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onAddBelow: () => void;
  children: React.ReactNode;
}

export default function SectionWrapper({
  section,
  isSelected,
  isEditing,
  index,
  totalSections,
  onSelect,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
  onAddBelow,
  children,
}: SectionWrapperProps) {
  if (!isEditing) return <>{children}</>;

  return (
    <div
      id={`section-${section.id}`}
      className="relative group"
      onClick={(e) => { e.stopPropagation(); onSelect(); }}
      style={{
        outline: isSelected ? '2px solid #b8935a' : '2px solid transparent',
        outlineOffset: '-2px',
        cursor: 'pointer',
      }}
    >
      {/* Hover / selected label and actions */}
      <div className={`absolute top-2 left-2 z-20 flex items-center gap-2 transition-opacity ${
        isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
      }`}>
        <span className="bg-[#b8935a] text-white font-sans text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm">
          {section.label}
        </span>
      </div>

      {/* Action buttons */}
      <div className={`absolute top-2 right-2 z-20 flex items-center gap-1 transition-opacity ${
        isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
      }`}>
        {index > 0 && (
          <button
            onClick={e => { e.stopPropagation(); onMoveUp(); }}
            className="bg-[#1a1a1a] text-white text-[11px] px-2 py-1 rounded-sm hover:bg-[#333] transition-colors"
            title="Move up"
          >
            ↑
          </button>
        )}
        {index < totalSections - 1 && (
          <button
            onClick={e => { e.stopPropagation(); onMoveDown(); }}
            className="bg-[#1a1a1a] text-white text-[11px] px-2 py-1 rounded-sm hover:bg-[#333] transition-colors"
            title="Move down"
          >
            ↓
          </button>
        )}
        <button
          onClick={e => { e.stopPropagation(); onDuplicate(); }}
          className="bg-[#1a1a1a] text-white text-[11px] px-2 py-1 rounded-sm hover:bg-[#333] transition-colors"
          title="Duplicate"
        >
          ⊕
        </button>
        <button
          onClick={e => { e.stopPropagation(); onDelete(); }}
          className="bg-red-600 text-white text-[11px] px-2 py-1 rounded-sm hover:bg-red-700 transition-colors"
          title="Delete"
        >
          ⊗
        </button>
      </div>

      {/* Visibility dim */}
      {!section.visible && (
        <div className="absolute inset-0 bg-black/30 z-10 pointer-events-none flex items-center justify-center">
          <span className="font-sans text-white text-xs bg-black/60 px-3 py-1 rounded-full">Hidden</span>
        </div>
      )}

      {children}

      {/* Add section below */}
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20 transition-opacity ${
        isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
      }`}>
        <button
          onClick={e => { e.stopPropagation(); onAddBelow(); }}
          className="bg-[#b8935a] text-white font-sans text-[10px] px-3 py-1 rounded-full shadow-lg hover:opacity-90 whitespace-nowrap"
        >
          + Add Section Below
        </button>
      </div>
    </div>
  );
}
