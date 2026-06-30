"use client";

import type { SiteData, ContactPill } from "@/lib/content";
import { Card, FieldLabel, SectionHeader, TextField } from "../fields";
import { ListEditor } from "../ListEditor";
import { MediaPicker } from "../MediaPicker";
import { StringListEditor } from "./StringListEditor";

interface Props {
  contact: SiteData["contact"];
  onChange: (next: SiteData["contact"]) => void;
}

const PILL_TYPES: ContactPill["type"][] = ["link", "mail", "tel", "copy"];

export function ContactEditor({ contact, onChange }: Props) {
  const set = <K extends keyof SiteData["contact"]>(key: K, value: SiteData["contact"][K]) =>
    onChange({ ...contact, [key]: value });

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Contact"
        description="The closing section: intro lines, the typewriter line, contact buttons (pills), focus areas and the background video."
      />

      <Card>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField label="Section number" hint="e.g. 06" value={contact.no} onChange={(v) => set("no", v)} />
            <TextField label="Section label" value={contact.label} onChange={(v) => set("label", v)} />
          </div>
          <TextField label="Typewriter line" hint="Animated line that types itself out." value={contact.typewriter} onChange={(v) => set("typewriter", v)} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField label="Location" value={contact.location} onChange={(v) => set("location", v)} />
            <TextField label="Availability" value={contact.availability} onChange={(v) => set("availability", v)} />
          </div>
        </div>
      </Card>

      <Card>
        <FieldLabel label="Intro lines" hint="Each line appears on its own row." />
        <StringListEditor items={contact.introLines} onChange={(introLines) => set("introLines", introLines)} addLabel="Add line" />
      </Card>

      <Card>
        <FieldLabel label="Focus areas" hint="Short keyword chips." />
        <StringListEditor items={contact.focus} onChange={(focus) => set("focus", focus)} addLabel="Add focus area" placeholder="e.g. Tourism" />
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Contact buttons (pills)</h3>
        <ListEditor<ContactPill>
          items={contact.pills}
          onChange={(pills) => set("pills", pills)}
          makeNew={() => ({ id: `p${Date.now()}`, label: "New", value: "", href: "", type: "link" })}
          addLabel="Add contact button"
          itemTitle={(p) => p.label}
          itemSubtitle={(p) => p.value}
          renderItem={(pill, _i, update) => (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField label="Label" value={pill.label} onChange={(v) => update({ label: v })} />
                <div>
                  <FieldLabel label="Type" hint="Controls how the button behaves." />
                  <select
                    value={pill.type}
                    onChange={(e) => update({ type: e.target.value as ContactPill["type"] })}
                    className="w-full bg-[#15130f] border border-[#2a2620] rounded-lg px-3.5 py-2.5 text-[#ece7dd] text-sm focus:outline-none focus:border-[#c9a25e]"
                  >
                    {PILL_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <TextField label="Value" hint="The text shown, e.g. the email address." value={pill.value} onChange={(v) => update({ value: v })} />
              <TextField label="Link (href)" hint="Where the button goes. Leave empty for copy buttons." value={pill.href} onChange={(v) => update({ href: v })} />
            </div>
          )}
        />
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Background</h3>
        <div className="flex flex-col gap-4">
          <MediaPicker label="Background video" value={contact.bgVideo} onChange={(v) => set("bgVideo", v)} accept="video" />
          <MediaPicker label="Background poster" hint="Still image shown before the video loads." value={contact.bgPoster} onChange={(v) => set("bgPoster", v)} accept="image" />
        </div>
      </Card>
    </div>
  );
}
