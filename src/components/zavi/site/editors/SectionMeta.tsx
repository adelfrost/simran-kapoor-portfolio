"use client";

import { Card, TextArea, TextField } from "../fields";

interface MetaShape {
  no: string;
  label: string;
  heading: string;
  intro: string;
}

interface Props<T extends MetaShape> {
  data: T;
  onChange: (patch: Partial<MetaShape>) => void;
}

/** Shared editor for the no / label / heading / intro block common to several sections. */
export function SectionMeta<T extends MetaShape>({ data, onChange }: Props<T>) {
  return (
    <Card>
      <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Section heading</h3>
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField label="Section number" hint="e.g. 02" value={data.no} onChange={(v) => onChange({ no: v })} />
          <TextField label="Section label" value={data.label} onChange={(v) => onChange({ label: v })} />
        </div>
        <TextField label="Heading" value={data.heading} onChange={(v) => onChange({ heading: v })} />
        <TextArea label="Intro" value={data.intro} onChange={(v) => onChange({ intro: v })} rows={2} />
      </div>
    </Card>
  );
}
