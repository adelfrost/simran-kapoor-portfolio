"use client";

import type { SiteData, PartnerGroup, Partner } from "@/lib/content";
import { Card, GoldButton, SectionHeader, TextArea, TextField } from "../fields";
import { ListEditor } from "../ListEditor";
import { SectionMeta } from "./SectionMeta";

interface Props {
  partnerships: SiteData["partnerships"];
  onChange: (next: SiteData["partnerships"]) => void;
}

function PartnersEditor({ partners, onChange }: { partners: Partner[]; onChange: (next: Partner[]) => void }) {
  function update(i: number, patch: Partial<Partner>) {
    const next = partners.slice();
    next[i] = { ...next[i], ...patch };
    onChange(next);
  }
  function move(from: number, to: number) {
    if (to < 0 || to >= partners.length) return;
    const next = partners.slice();
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    onChange(next);
  }
  return (
    <div className="flex flex-col gap-3">
      {partners.length === 0 && <p className="text-sm text-[#7d766a] italic">No partners yet.</p>}
      {partners.map((p, i) => (
        <div key={i} className="rounded-lg border border-[#231f19] bg-[#15130f] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7d766a]">Partner {i + 1}</span>
            <div className="flex gap-1">
              <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0} className="h-7 w-7 rounded-md text-[#9a9182] hover:text-[#ece7dd] disabled:opacity-25">↑</button>
              <button type="button" onClick={() => move(i, i + 1)} disabled={i === partners.length - 1} className="h-7 w-7 rounded-md text-[#9a9182] hover:text-[#ece7dd] disabled:opacity-25">↓</button>
              <button type="button" onClick={() => onChange(partners.filter((_, idx) => idx !== i))} className="h-7 w-7 rounded-md text-red-400/70 hover:text-red-400">✕</button>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <TextField label="Name" value={p.name} onChange={(v) => update(i, { name: v })} />
            <TextArea label="Note" value={p.note} onChange={(v) => update(i, { note: v })} rows={2} />
          </div>
        </div>
      ))}
      <div>
        <GoldButton onClick={() => onChange([...partners, { name: "", note: "" }])}>+ Add partner</GoldButton>
      </div>
    </div>
  );
}

export function PartnershipsEditor({ partnerships, onChange }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Partnerships"
        description="Partner brands grouped by category. Each group has a title and a list of partners with notes."
      />

      <SectionMeta data={partnerships} onChange={(patch) => onChange({ ...partnerships, ...patch })} />

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Partner groups</h3>
        <ListEditor<PartnerGroup>
          items={partnerships.groups}
          onChange={(groups) => onChange({ ...partnerships, groups })}
          makeNew={() => ({ id: `g${Date.now()}`, category: "New category", partners: [] })}
          addLabel="Add group"
          itemTitle={(g) => g.category}
          itemSubtitle={(g) => `${g.partners.length} partner${g.partners.length === 1 ? "" : "s"}`}
          renderItem={(group, _i, update) => (
            <div className="flex flex-col gap-4">
              <TextField label="Category" value={group.category} onChange={(v) => update({ category: v })} />
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b9b0a0]">Partners</p>
                <PartnersEditor partners={group.partners} onChange={(partners) => update({ partners })} />
              </div>
            </div>
          )}
        />
      </Card>
    </div>
  );
}
