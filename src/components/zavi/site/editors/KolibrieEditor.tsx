"use client";

import type { KolibrieConfig } from "@/lib/content";
import { SectionHeader, Card, TextField, TextArea } from "../fields";
import { MediaPicker } from "../MediaPicker";
import { ListEditor } from "../ListEditor";

interface Props {
  kolibrie: KolibrieConfig;
  onChange: (next: KolibrieConfig) => void;
}

export function KolibrieEditor({ kolibrie, onChange }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Kolibrie Hero & Drops"
        description="Edit the script wordmark, hero headline, cursor card photos, Latest Drops 3D stack, and dark-mode journey section."
      />

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Hero &amp; Wordmark</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="Script Wordmark"
            value={kolibrie.wordmark}
            onChange={(wordmark) => onChange({ ...kolibrie, wordmark })}
          />
          <TextField
            label="Hero Link Label"
            value={kolibrie.heroLinkLabel}
            onChange={(heroLinkLabel) => onChange({ ...kolibrie, heroLinkLabel })}
          />
          <TextField
            label="Headline Line 1"
            value={kolibrie.heroTop}
            onChange={(heroTop) => onChange({ ...kolibrie, heroTop })}
          />
          <TextField
            label="Headline Line 2 Prefix"
            value={kolibrie.heroBottomPrefix}
            onChange={(heroBottomPrefix) => onChange({ ...kolibrie, heroBottomPrefix })}
          />
          <TextField
            label="Headline Serif Word"
            value={kolibrie.heroBottomAccent}
            onChange={(heroBottomAccent) => onChange({ ...kolibrie, heroBottomAccent })}
          />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <MediaPicker
            label="Hero Background Poster"
            value={kolibrie.heroPosterUrl}
            onChange={(heroPosterUrl) => onChange({ ...kolibrie, heroPosterUrl })}
            accept="image"
          />
          <MediaPicker
            label="Hero Background Video (optional MP4)"
            value={kolibrie.heroVideoUrl}
            onChange={(heroVideoUrl) => onChange({ ...kolibrie, heroVideoUrl })}
            accept="video"
          />
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Hero Cursor Cards (8 Photos)</h3>
        <ListEditor
          items={kolibrie.heroCards}
          addLabel="+ Add hero photo"
          emptyHint="No hero cursor cards."
          onChange={(heroCards) => onChange({ ...kolibrie, heroCards })}
          makeNew={() => ({ id: `hc_${Date.now()}`, image: "", label: "Campaign" })}
          itemTitle={(item, i) => `${i + 1}. ${item.label || "Photo"}`}
          renderItem={(item, _, update) => (
            <div className="flex flex-col gap-3">
              <TextField label="Label" value={item.label} onChange={(label) => update({ label })} />
              <MediaPicker label="Image URL" value={item.image} onChange={(image) => update({ image })} accept="image" />
            </div>
          )}
        />
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Latest Drops (3D Pinned Stack)</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mb-4">
          <TextField
            label="Eyebrow"
            value={kolibrie.drops.eyebrow}
            onChange={(eyebrow) => onChange({ ...kolibrie, drops: { ...kolibrie.drops, eyebrow } })}
          />
          <TextField
            label="Badge Ring Text"
            value={kolibrie.drops.badgeText}
            onChange={(badgeText) => onChange({ ...kolibrie, drops: { ...kolibrie.drops, badgeText } })}
          />
          <TextField
            label="Headline"
            value={kolibrie.drops.headline}
            onChange={(headline) => onChange({ ...kolibrie, drops: { ...kolibrie.drops, headline } })}
          />
          <TextField
            label="Headline Serif Word"
            value={kolibrie.drops.headlineAccent}
            onChange={(headlineAccent) => onChange({ ...kolibrie, drops: { ...kolibrie.drops, headlineAccent } })}
          />
        </div>

        <ListEditor
          items={kolibrie.drops.cards}
          addLabel="+ Add drop card"
          emptyHint="No drop cards."
          onChange={(cards) => onChange({ ...kolibrie, drops: { ...kolibrie.drops, cards } })}
          makeNew={() => ({
            id: `drop_${Date.now()}`,
            title: "NEW DROP",
            color: "tomato" as const,
            image: "",
            brandId: "mondrian",
            href: "#portfolio",
          })}
          itemTitle={(item, i) => `${i + 1}. ${item.title} (${item.color})`}
          renderItem={(item, _, update) => (
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <TextField label="Title" value={item.title} onChange={(title) => update({ title })} />
                <div>
                  <label className="block mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b9b0a0]">
                    Frame Color
                  </label>
                  <select
                    value={item.color}
                    onChange={(e) => update({ color: e.target.value as typeof item.color })}
                    className="w-full bg-[#15130f] border border-[#2a2620] rounded-lg px-3.5 py-2.5 text-[#ece7dd] text-sm"
                  >
                    <option value="tomato">Tomato (#ef4a23)</option>
                    <option value="sky">Sky (#8fc6e8)</option>
                    <option value="butter">Butter (#ffd46e)</option>
                    <option value="sage">Sage (#b9c48a)</option>
                    <option value="pink">Pink (#f6a9c2)</option>
                  </select>
                </div>
              </div>
              <MediaPicker label="Image URL" value={item.image} onChange={(image) => update({ image })} accept="image" />
            </div>
          )}
        />
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Dark-Theme Journey Section</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="Stamp Text"
            value={kolibrie.flock.stampText}
            onChange={(stampText) => onChange({ ...kolibrie, flock: { ...kolibrie.flock, stampText } })}
          />
          <TextField
            label="Eyebrow"
            value={kolibrie.flock.eyebrow}
            onChange={(eyebrow) => onChange({ ...kolibrie, flock: { ...kolibrie.flock, eyebrow } })}
          />
          <TextField
            label="Headline Word 1 (Serif)"
            value={kolibrie.flock.headlinePrefix}
            onChange={(headlinePrefix) => onChange({ ...kolibrie, flock: { ...kolibrie.flock, headlinePrefix } })}
          />
          <TextField
            label="Headline Word 2 (Bold)"
            value={kolibrie.flock.headlineBold}
            onChange={(headlineBold) => onChange({ ...kolibrie, flock: { ...kolibrie.flock, headlineBold } })}
          />
          <TextField
            label="Headline Word 3 (Serif)"
            value={kolibrie.flock.headlineSuffix}
            onChange={(headlineSuffix) => onChange({ ...kolibrie, flock: { ...kolibrie.flock, headlineSuffix } })}
          />
        </div>
        <div className="mt-4">
          <TextArea
            label="Paragraph"
            value={kolibrie.flock.paragraph}
            onChange={(paragraph) => onChange({ ...kolibrie, flock: { ...kolibrie.flock, paragraph } })}
            rows={3}
          />
        </div>
      </Card>
    </div>
  );
}
