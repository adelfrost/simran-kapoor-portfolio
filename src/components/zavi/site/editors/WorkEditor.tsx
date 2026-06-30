"use client";

import type { SiteData, Project } from "@/lib/content";
import { Card, SectionHeader, TextArea, TextField, Toggle } from "../fields";
import { ListEditor } from "../ListEditor";
import { MediaPicker } from "../MediaPicker";
import { SectionMeta } from "./SectionMeta";
import { StringListEditor } from "./StringListEditor";
import { GoldButton } from "../fields";

interface Props {
  work: SiteData["work"];
  onChange: (next: SiteData["work"]) => void;
}

function GalleryEditor({ items, onChange }: { items: string[]; onChange: (next: string[]) => void }) {
  function move(from: number, to: number) {
    if (to < 0 || to >= items.length) return;
    const next = items.slice();
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    onChange(next);
  }
  return (
    <div className="flex flex-col gap-3">
      {items.length === 0 && <p className="text-sm text-[#7d766a] italic">No gallery images yet.</p>}
      {items.map((url, i) => (
        <div key={i} className="rounded-lg border border-[#231f19] bg-[#15130f] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7d766a]">
              Image {i + 1}
            </span>
            <div className="flex gap-1">
              <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0} className="h-7 w-7 rounded-md text-[#9a9182] hover:text-[#ece7dd] disabled:opacity-25">↑</button>
              <button type="button" onClick={() => move(i, i + 1)} disabled={i === items.length - 1} className="h-7 w-7 rounded-md text-[#9a9182] hover:text-[#ece7dd] disabled:opacity-25">↓</button>
              <button type="button" onClick={() => onChange(items.filter((_, idx) => idx !== i))} className="h-7 w-7 rounded-md text-red-400/70 hover:text-red-400">✕</button>
            </div>
          </div>
          <MediaPicker
            label=""
            value={url}
            onChange={(v) => {
              const next = items.slice();
              next[i] = v;
              onChange(next);
            }}
            accept="image"
          />
        </div>
      ))}
      <div>
        <GoldButton onClick={() => onChange([...items, ""])}>+ Add gallery image</GoldButton>
      </div>
    </div>
  );
}

export function WorkEditor({ work, onChange }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Work"
        description="Your selected projects. Each project has copy, tags, a cover image, an optional gallery, a looping reel and an external video link."
      />

      <SectionMeta data={work} onChange={(patch) => onChange({ ...work, ...patch })} />

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Projects</h3>
        <ListEditor<Project>
          items={work.projects}
          onChange={(projects) => onChange({ ...work, projects })}
          makeNew={() => ({
            id: `w${Date.now()}`,
            no: "",
            title: "New project",
            period: "",
            role: "",
            description: "",
            tags: [],
            image: "",
            gallery: [],
            videoUrl: "",
            reel: "",
            featured: false,
          })}
          addLabel="Add project"
          itemTitle={(p) => p.title}
          itemSubtitle={(p) => [p.period, p.role].filter(Boolean).join(" · ")}
          renderItem={(project, _i, update) => (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[100px_1fr]">
                <TextField label="Number" hint="e.g. 01" value={project.no} onChange={(v) => update({ no: v })} />
                <TextField label="Title" value={project.title} onChange={(v) => update({ title: v })} />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField label="Period" value={project.period} onChange={(v) => update({ period: v })} />
                <TextField label="Role" value={project.role} onChange={(v) => update({ role: v })} />
              </div>
              <TextArea label="Description" value={project.description} onChange={(v) => update({ description: v })} rows={3} />

              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b9b0a0]">Tags</p>
                <StringListEditor items={project.tags} onChange={(tags) => update({ tags })} addLabel="Add tag" placeholder="e.g. Global Campaign" />
              </div>

              <MediaPicker label="Cover image" value={project.image} onChange={(v) => update({ image: v })} accept="image" />

              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b9b0a0]">Gallery</p>
                <GalleryEditor items={project.gallery} onChange={(gallery) => update({ gallery })} />
              </div>

              <MediaPicker label="Looping reel (optional)" hint="A short local video that loops on the card." value={project.reel} onChange={(v) => update({ reel: v })} accept="video" />
              <TextField label="External video URL (optional)" hint="YouTube or Instagram link." value={project.videoUrl} onChange={(v) => update({ videoUrl: v })} />
              <Toggle label="Featured" hint="Highlight this project in the layout." checked={project.featured} onChange={(v) => update({ featured: v })} />
            </div>
          )}
        />
      </Card>
    </div>
  );
}
