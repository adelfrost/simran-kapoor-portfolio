"use client";

import type { SiteData } from "@/lib/content";
import { Card, SectionHeader, TextField } from "../fields";

interface Props {
  footer: SiteData["footer"];
  onChange: (next: SiteData["footer"]) => void;
}

export function FooterEditor({ footer, onChange }: Props) {
  const set = <K extends keyof SiteData["footer"]>(key: K, value: SiteData["footer"][K]) =>
    onChange({ ...footer, [key]: value });

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader title="Footer" description="The bottom strip of the site." />
      <Card>
        <div className="flex flex-col gap-4">
          <TextField label="Copyright" hint="e.g. © 2026 — Diana Ramirez" value={footer.copy} onChange={(v) => set("copy", v)} />
          <TextField label="Tagline" value={footer.tagline} onChange={(v) => set("tagline", v)} />
          <TextField label="Note" hint="A short closing note, e.g. the location." value={footer.note} onChange={(v) => set("note", v)} />
        </div>
      </Card>
    </div>
  );
}
