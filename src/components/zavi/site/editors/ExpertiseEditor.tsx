"use client";

import type { SiteData, ExpertiseItem } from "@/lib/content";
import { Card, SectionHeader, TextArea, TextField } from "../fields";
import { ListEditor } from "../ListEditor";
import { SectionMeta } from "./SectionMeta";

interface Props {
  expertise: SiteData["expertise"];
  onChange: (next: SiteData["expertise"]) => void;
}

export function ExpertiseEditor({ expertise, onChange }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Expertise"
        description="The capabilities grid. Each card has a number, a title and a short description."
      />

      <SectionMeta data={expertise} onChange={(patch) => onChange({ ...expertise, ...patch })} />

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Expertise items</h3>
        <ListEditor<ExpertiseItem>
          items={expertise.items}
          onChange={(items) => onChange({ ...expertise, items })}
          makeNew={() => ({ id: `e${Date.now()}`, no: "", title: "New skill", description: "" })}
          addLabel="Add expertise item"
          itemTitle={(e) => e.title}
          renderItem={(item, _i, update) => (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[120px_1fr]">
                <TextField label="Number" hint="e.g. 01" value={item.no} onChange={(v) => update({ no: v })} />
                <TextField label="Title" value={item.title} onChange={(v) => update({ title: v })} />
              </div>
              <TextArea label="Description" value={item.description} onChange={(v) => update({ description: v })} rows={3} />
            </div>
          )}
        />
      </Card>
    </div>
  );
}
