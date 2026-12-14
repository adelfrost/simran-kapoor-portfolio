"use client";

import type { VhsFilmItem } from "@/lib/content";
import { SectionHeader, Card, TextField, TextArea } from "../fields";
import { MediaPicker } from "../MediaPicker";
import { ListEditor } from "../ListEditor";

interface Props {
  shelf: VhsFilmItem[];
  onChange: (next: VhsFilmItem[]) => void;
}

export function ShelfEditor({ shelf, onChange }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="VHS Campaign Shelf"
        description="Edit the 3D VHS tapes, covers, synopses, and Google Drive video preview links."
      />
      <Card>
        <ListEditor
          items={shelf}
          addLabel="+ Add campaign tape"
          emptyHint="No campaigns on shelf."
          onChange={onChange}
          makeNew={() => ({
            id: `vhs_${Date.now()}`,
            brandId: "mondrian",
            era: "Mondrian",
            title: "New Campaign",
            subtitle: "CAMPAIGN SUBTITLE",
            tag: "REEL",
            year: "2026",
            genre: "Hospitality Film",
            duration: "30s Cut",
            synopsis: "",
            credit: "Simran Kapoor",
            coverImage: "",
            spineColor: "#ef4a23",
            spineTextColor: "#faf3e4",
            videoUrl: "",
          })}
          itemTitle={(item, i) => `${i + 1}. ${item.title} (${item.era})`}
          renderItem={(item, _, update) => (
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <TextField label="Title" value={item.title} onChange={(title) => update({ title })} />
                <TextField label="Brand ID (mondrian/waldorf/chedi/kempinski/ihg)" value={item.brandId} onChange={(brandId) => update({ brandId })} />
                <TextField label="Subtitle" value={item.subtitle} onChange={(subtitle) => update({ subtitle })} />
                <TextField label="Era / Property" value={item.era} onChange={(era) => update({ era })} />
                <TextField label="Year" value={item.year} onChange={(year) => update({ year })} />
                <TextField label="Genre" value={item.genre} onChange={(genre) => update({ genre })} />
                <TextField label="Duration / Format" value={item.duration} onChange={(duration) => update({ duration })} />
                <TextField label="Spine Color (hex)" value={item.spineColor} onChange={(spineColor) => update({ spineColor })} />
              </div>
              <TextArea label="Synopsis" value={item.synopsis} onChange={(synopsis) => update({ synopsis })} rows={3} />
              <TextField label="Credit" value={item.credit} onChange={(credit) => update({ credit })} />
              <MediaPicker label="Cover Image URL" value={item.coverImage} onChange={(coverImage) => update({ coverImage })} accept="image" />
              <TextField label="Google Drive Preview / Video URL" value={item.videoUrl} onChange={(videoUrl) => update({ videoUrl })} />
            </div>
          )}
        />
      </Card>
    </div>
  );
}
