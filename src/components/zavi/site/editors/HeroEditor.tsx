"use client";

import type { SiteData, DisplayLine, Stat, HeroVideo } from "@/lib/content";
import { Card, SectionHeader, TextArea, TextField, Toggle } from "../fields";
import { ListEditor } from "../ListEditor";
import { MediaPicker } from "../MediaPicker";
import { StringListEditor } from "./StringListEditor";

interface Props {
  hero: SiteData["hero"];
  onChange: (next: SiteData["hero"]) => void;
}

export function HeroEditor({ hero, onChange }: Props) {
  const set = <K extends keyof SiteData["hero"]>(key: K, value: SiteData["hero"][K]) =>
    onChange({ ...hero, [key]: value });

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Hero"
        description="The opening screen: headline lines, intro text, tags, key stats, the availability badge and the background videos."
      />

      <Card>
        <div className="flex flex-col gap-4">
          <TextField label="Eyebrow" hint="Small label above the headline." value={hero.eyebrow} onChange={(v) => set("eyebrow", v)} />
          <TextArea label="Description" value={hero.description} onChange={(v) => set("description", v)} rows={3} />
          <TextField label="Scroll label" hint="Text near the scroll-down indicator." value={hero.scrollLabel} onChange={(v) => set("scrollLabel", v)} />
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Headline lines</h3>
        <ListEditor<DisplayLine>
          items={hero.lines}
          onChange={(lines) => set("lines", lines)}
          makeNew={() => ({ text: "New line", accent: false, italic: false })}
          addLabel="Add line"
          itemTitle={(l) => l.text}
          renderItem={(line, _i, update) => (
            <div className="flex flex-col gap-3">
              <TextField label="Text" value={line.text} onChange={(v) => update({ text: v })} />
              <div className="grid grid-cols-2 gap-3">
                <Toggle label="Gold accent" checked={line.accent} onChange={(v) => update({ accent: v })} />
                <Toggle label="Italic serif" checked={line.italic} onChange={(v) => update({ italic: v })} />
              </div>
            </div>
          )}
        />
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Tags</h3>
        <StringListEditor
          items={hero.tags}
          onChange={(tags) => set("tags", tags)}
          addLabel="Add tag"
          placeholder="e.g. Formula 1"
        />
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Stats</h3>
        <ListEditor<Stat>
          items={hero.stats}
          onChange={(stats) => set("stats", stats)}
          makeNew={() => ({ value: "", label: "" })}
          addLabel="Add stat"
          itemTitle={(s) => `${s.value} ${s.label}`.trim() || "New stat"}
          renderItem={(stat, _i, update) => (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField label="Value" hint="e.g. 8+" value={stat.value} onChange={(v) => update({ value: v })} />
              <TextField label="Label" value={stat.label} onChange={(v) => update({ label: v })} />
            </div>
          )}
        />
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Availability badge</h3>
        <div className="flex flex-col gap-4">
          <TextField
            label="Availability text"
            value={hero.availability.text}
            onChange={(v) => set("availability", { ...hero.availability, text: v })}
          />
          <Toggle
            label="Show as active"
            hint="When on, shows the green pulsing indicator."
            checked={hero.availability.active}
            onChange={(v) => set("availability", { ...hero.availability, active: v })}
          />
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Background videos</h3>
        <ListEditor<HeroVideo>
          items={hero.videos}
          onChange={(videos) => set("videos", videos)}
          makeNew={() => ({ id: `v${Date.now()}`, label: "New video", src: "", poster: "" })}
          addLabel="Add video"
          itemTitle={(v) => v.label}
          renderItem={(video, _i, update) => (
            <div className="flex flex-col gap-4">
              <TextField label="Switcher label" value={video.label} onChange={(v) => update({ label: v })} />
              <MediaPicker
                label="Video file"
                value={video.src}
                onChange={(v) => update({ src: v })}
                accept="video"
              />
              <MediaPicker
                label="Poster (still image)"
                hint="Shown before the video loads."
                value={video.poster}
                onChange={(v) => update({ poster: v })}
                accept="image"
              />
            </div>
          )}
        />
      </Card>
    </div>
  );
}
