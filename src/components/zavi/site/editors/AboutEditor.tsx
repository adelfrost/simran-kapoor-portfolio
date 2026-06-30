"use client";

import type { SiteData, TimelineItem } from "@/lib/content";
import { Card, SectionHeader, TextArea, TextField } from "../fields";
import { ListEditor } from "../ListEditor";
import { MediaPicker } from "../MediaPicker";

interface Props {
  about: SiteData["about"];
  onChange: (next: SiteData["about"]) => void;
}

export function AboutEditor({ about, onChange }: Props) {
  const set = <K extends keyof SiteData["about"]>(key: K, value: SiteData["about"][K]) =>
    onChange({ ...about, [key]: value });

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="About"
        description="Your story: section label, heading, lead paragraph, pull-quote, portrait and your career timeline."
      />

      <Card>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField label="Section number" hint="e.g. 01" value={about.no} onChange={(v) => set("no", v)} />
            <TextField label="Section label" value={about.label} onChange={(v) => set("label", v)} />
          </div>
          <TextField label="Heading" value={about.heading} onChange={(v) => set("heading", v)} />
          <TextArea label="Lead paragraph" value={about.lead} onChange={(v) => set("lead", v)} rows={3} />
          <TextArea label="Pull quote" value={about.quote} onChange={(v) => set("quote", v)} rows={3} />
          <MediaPicker label="Portrait" value={about.portrait} onChange={(v) => set("portrait", v)} accept="image" />
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Career timeline</h3>
        <ListEditor<TimelineItem>
          items={about.timeline}
          onChange={(timeline) => set("timeline", timeline)}
          makeNew={() => ({
            id: `t${Date.now()}`,
            period: "",
            role: "",
            company: "",
            description: "",
            highlight: "",
          })}
          addLabel="Add timeline entry"
          itemTitle={(t) => t.role || "New entry"}
          itemSubtitle={(t) => `${t.company}${t.period ? ` · ${t.period}` : ""}`}
          renderItem={(item, _i, update) => (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField label="Period" hint="e.g. 2020 — Present" value={item.period} onChange={(v) => update({ period: v })} />
                <TextField label="Role" value={item.role} onChange={(v) => update({ role: v })} />
              </div>
              <TextField label="Company" value={item.company} onChange={(v) => update({ company: v })} />
              <TextArea label="Description" value={item.description} onChange={(v) => update({ description: v })} rows={3} />
              <TextArea label="Highlight" hint="Key brands or achievements." value={item.highlight} onChange={(v) => update({ highlight: v })} rows={2} />
            </div>
          )}
        />
      </Card>
    </div>
  );
}
