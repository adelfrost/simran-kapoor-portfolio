"use client";

import type { SiteData, CampaignFilm } from "@/lib/content";
import { Card, SectionHeader, TextField } from "../fields";
import { ListEditor } from "../ListEditor";
import { MediaPicker } from "../MediaPicker";
import { SectionMeta } from "./SectionMeta";

interface Props {
  films: SiteData["films"];
  onChange: (next: SiteData["films"]) => void;
}

export function FilmsEditor({ films, onChange }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Films"
        description="Campaign films embedded from YouTube. Each has a title, client, year, the watch URL and a poster image."
      />

      <SectionMeta data={films} onChange={(patch) => onChange({ ...films, ...patch })} />

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Films</h3>
        <ListEditor<CampaignFilm>
          items={films.items}
          onChange={(items) => onChange({ ...films, items })}
          makeNew={() => ({ id: `f${Date.now()}`, title: "New film", client: "", year: "", youtube: "", poster: "" })}
          addLabel="Add film"
          itemTitle={(f) => f.title}
          itemSubtitle={(f) => [f.client, f.year].filter(Boolean).join(" · ")}
          renderItem={(film, _i, update) => (
            <div className="flex flex-col gap-4">
              <TextField label="Title" value={film.title} onChange={(v) => update({ title: v })} />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField label="Client" value={film.client} onChange={(v) => update({ client: v })} />
                <TextField label="Year" value={film.year} onChange={(v) => update({ year: v })} />
              </div>
              <TextField label="YouTube watch URL" hint="The full https://www.youtube.com/watch?v=… link." value={film.youtube} onChange={(v) => update({ youtube: v })} />
              <MediaPicker label="Poster image" value={film.poster} onChange={(v) => update({ poster: v })} accept="image" />
            </div>
          )}
        />
      </Card>
    </div>
  );
}
