"use client";

import { ReactNode, useState } from "react";
import { GhostButton, GoldButton } from "./fields";

/* ============================================================
   Generic list editor: add / remove / reorder (up-down) with
   collapsible item cards. Works for any item shape via render
   props. Keeps the content manager from becoming one giant form.
   ============================================================ */

export interface ListEditorProps<T> {
  items: T[];
  onChange: (next: T[]) => void;
  makeNew: () => T;
  addLabel?: string;
  /** A short title for a collapsed card. */
  itemTitle: (item: T, index: number) => string;
  /** Optional short subtitle under the title. */
  itemSubtitle?: (item: T, index: number) => string | undefined;
  /** Render the full editor body for an item. */
  renderItem: (item: T, index: number, update: (patch: Partial<T>) => void) => ReactNode;
  /** When true, cards start expanded. */
  defaultOpen?: boolean;
  emptyHint?: string;
}

function move<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const next = arr.slice();
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function ListEditor<T>({
  items,
  onChange,
  makeNew,
  addLabel = "Add item",
  itemTitle,
  itemSubtitle,
  renderItem,
  defaultOpen = false,
  emptyHint = "No items yet. Add one to get started.",
}: ListEditorProps<T>) {
  const [open, setOpen] = useState<Record<number, boolean>>(() =>
    defaultOpen ? Object.fromEntries(items.map((_, i) => [i, true])) : {}
  );

  function toggle(i: number) {
    setOpen((o) => ({ ...o, [i]: !o[i] }));
  }

  function update(index: number, patch: Partial<T>) {
    const next = items.slice();
    next[index] = { ...next[index], ...patch };
    onChange(next);
  }

  function remove(index: number) {
    onChange(items.filter((_, i) => i !== index));
  }

  function add() {
    onChange([...items, makeNew()]);
    setOpen((o) => ({ ...o, [items.length]: true }));
  }

  return (
    <div className="flex flex-col gap-3">
      {items.length === 0 && (
        <p className="text-sm text-[#7d766a] italic py-2">{emptyHint}</p>
      )}

      {items.map((item, i) => {
        const isOpen = !!open[i];
        const subtitle = itemSubtitle?.(item, i);
        return (
          <div key={i} className="rounded-xl border border-[#231f19] bg-[#13110d] overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3">
              <button
                type="button"
                onClick={() => toggle(i)}
                className="flex flex-1 items-center gap-3 text-left min-w-0"
              >
                <span
                  className={`text-[#c9a25e] text-xs transition-transform ${isOpen ? "rotate-90" : ""}`}
                >
                  ▶
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-[#ece7dd]">
                    {itemTitle(item, i) || `Item ${i + 1}`}
                  </span>
                  {subtitle && (
                    <span className="block truncate text-[11px] text-[#7d766a]">{subtitle}</span>
                  )}
                </span>
              </button>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label="Move up"
                  onClick={() => onChange(move(items, i, i - 1))}
                  disabled={i === 0}
                  className="h-7 w-7 rounded-md text-[#9a9182] hover:bg-[#1d1a15] hover:text-[#ece7dd] disabled:opacity-25 transition-colors"
                >
                  ↑
                </button>
                <button
                  type="button"
                  aria-label="Move down"
                  onClick={() => onChange(move(items, i, i + 1))}
                  disabled={i === items.length - 1}
                  className="h-7 w-7 rounded-md text-[#9a9182] hover:bg-[#1d1a15] hover:text-[#ece7dd] disabled:opacity-25 transition-colors"
                >
                  ↓
                </button>
                <button
                  type="button"
                  aria-label="Remove"
                  onClick={() => {
                    if (confirm("Remove this item?")) remove(i);
                  }}
                  className="h-7 w-7 rounded-md text-red-400/70 hover:bg-red-500/10 hover:text-red-400 transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
            {isOpen && (
              <div className="border-t border-[#231f19] px-4 py-4 flex flex-col gap-4">
                {renderItem(item, i, (patch) => update(i, patch))}
              </div>
            )}
          </div>
        );
      })}

      <div>
        <GoldButton onClick={add}>+ {addLabel}</GoldButton>
      </div>
    </div>
  );
}
