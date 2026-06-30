"use client";

import { GoldButton } from "../fields";

interface Props {
  items: string[];
  onChange: (next: string[]) => void;
  addLabel?: string;
  placeholder?: string;
}

function move(arr: string[], from: number, to: number): string[] {
  if (to < 0 || to >= arr.length) return arr;
  const next = arr.slice();
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

/** Compact reorderable editor for a plain string[] (tags, lines, etc.). */
export function StringListEditor({ items, onChange, addLabel = "Add", placeholder }: Props) {
  return (
    <div className="flex flex-col gap-2">
      {items.length === 0 && <p className="text-sm text-[#7d766a] italic">No items yet.</p>}
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            type="text"
            value={item}
            placeholder={placeholder}
            onChange={(e) => {
              const next = items.slice();
              next[i] = e.target.value;
              onChange(next);
            }}
            className="flex-1 bg-[#15130f] border border-[#2a2620] rounded-lg px-3.5 py-2.5 text-[#ece7dd] text-sm placeholder-[#5c564b] focus:outline-none focus:border-[#c9a25e] transition-colors"
          />
          <button
            type="button"
            aria-label="Move up"
            onClick={() => onChange(move(items, i, i - 1))}
            disabled={i === 0}
            className="h-9 w-9 rounded-lg border border-[#2a2620] text-[#9a9182] hover:text-[#ece7dd] disabled:opacity-25 transition-colors"
          >
            ↑
          </button>
          <button
            type="button"
            aria-label="Move down"
            onClick={() => onChange(move(items, i, i + 1))}
            disabled={i === items.length - 1}
            className="h-9 w-9 rounded-lg border border-[#2a2620] text-[#9a9182] hover:text-[#ece7dd] disabled:opacity-25 transition-colors"
          >
            ↓
          </button>
          <button
            type="button"
            aria-label="Remove"
            onClick={() => onChange(items.filter((_, idx) => idx !== i))}
            className="h-9 w-9 rounded-lg border border-red-500/20 text-red-400/70 hover:text-red-400 hover:border-red-500/50 transition-colors"
          >
            ✕
          </button>
        </div>
      ))}
      <div>
        <GoldButton onClick={() => onChange([...items, ""])}>+ {addLabel}</GoldButton>
      </div>
    </div>
  );
}
